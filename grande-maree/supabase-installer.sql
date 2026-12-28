-- Grande Marée : classement et sauvegarde en ligne.
-- Tout est dans le schéma « maree » + les fonctions public.maree_*. Pour tout enlever : supabase-effacer.sql
create schema maree;
revoke all on schema maree from public, anon, authenticated;

create table maree.joueurs (
  id bigint generated always as identity primary key,
  nom text not null check (char_length(nom) between 2 and 14),
  code_hash bytea not null unique,
  faits jsonb not null default '{}', -- numéro du niveau (0 à 199) -> [bouées 1 à 7, personnes sauvées]
  cree_le timestamptz not null default now(),
  vu_le timestamptz not null default now()
);
create unique index joueurs_nom on maree.joueurs (lower(nom));
alter table maree.joueurs enable row level security;
revoke all on all tables in schema maree from public, anon, authenticated;

create function maree.cle(p text) returns bytea language sql immutable set search_path = '' as
$$ select sha256(convert_to(upper(regexp_replace(coalesce(p, ''), '[^A-Za-z0-9]', '', 'g')), 'UTF8')) $$;

create function public.maree_creer(p_nom text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare n text := trim(regexp_replace(coalesce(p_nom, ''), '[^[:alnum:] _.''-]', '', 'g')); a text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; b bytea := uuid_send(gen_random_uuid()); c text := ''; i int;
begin
  if char_length(n) not between 2 and 14 then return jsonb_build_object('erreur', 'nom'); end if;
  if (select count(*) from maree.joueurs where cree_le > now() - interval '1 hour') >= 100 or (select count(*) from maree.joueurs) >= 20000 then return jsonb_build_object('erreur', 'plein'); end if;
  foreach i in array array[0,1,2,3,4,5,10,11,12,13] loop c := c || substr(a, get_byte(b, i) % 32 + 1, 1); end loop;
  begin insert into maree.joueurs (nom, code_hash) values (n, maree.cle(c));
  exception when unique_violation then return jsonb_build_object('erreur', 'pris'); end;
  return jsonb_build_object('nom', n, 'code', c);
end $$;

create function public.maree_sync(p_code text, p_faits jsonb default '{}') returns jsonb language plpgsql security definer set search_path = '' as $$
declare j maree.joueurs; s jsonb; k int; b int; v int; t text;
begin
  select * into j from maree.joueurs where code_hash = maree.cle(p_code) for update;
  if not found then return jsonb_build_object('erreur', 'code'); end if;
  s := j.faits;
  if jsonb_typeof(p_faits) = 'object' then
    for k in 0..199 loop
      t := k::text;
      if (p_faits -> t ->> 0) ~ '^[1-7]$' and (p_faits -> t ->> 1) ~ '^[0-9]{1,3}$' then
        b := (p_faits -> t ->> 0)::int | coalesce((s -> t ->> 0)::int, 0);
        v := greatest(least((p_faits -> t ->> 1)::int, 720), coalesce((s -> t ->> 1)::int, 0));
        s := s || jsonb_build_object(t, jsonb_build_array(b, v));
      end if;
    end loop;
  end if;
  update maree.joueurs set faits = s, vu_le = now() where id = j.id;
  return jsonb_build_object('nom', j.nom, 'faits', s);
end $$;

create function public.maree_classement() returns jsonb language sql stable security definer set search_path = '' as $$
  with t as (select j.nom, j.cree_le, sum((e.value ->> 1)::int) sauves from maree.joueurs j, jsonb_each(j.faits) e group by j.id)
  select jsonb_build_object('total', coalesce((select sum(sauves) from t), 0), 'liste', coalesce((select jsonb_agg(jsonb_build_object('nom', nom, 'sauves', sauves) order by sauves desc, cree_le) from (select * from t order by sauves desc, cree_le limit 50) q), '[]')) $$;

create function public.maree_supprimer(p_code text) returns boolean language sql security definer set search_path = '' as
$$ with d as (delete from maree.joueurs where code_hash = maree.cle(p_code) returning 1) select exists (select 1 from d) $$;

revoke all on function maree.cle(text), public.maree_creer(text), public.maree_sync(text, jsonb), public.maree_classement(), public.maree_supprimer(text) from public, anon, authenticated;
grant execute on function public.maree_creer(text), public.maree_sync(text, jsonb), public.maree_classement(), public.maree_supprimer(text) to anon, authenticated;

-- Niveaux créés par les joueurs. Un niveau signalé par 3 joueurs différents disparaît tout seul (visible = false).
create table maree.niveaux (
  id bigint generated always as identity primary key,
  joueur bigint not null references maree.joueurs(id) on delete cascade,
  a smallint not null check (a between 0 and 99), -- le nom vient de deux listes de mots du jeu : pas de texte libre
  b smallint not null check (b between 0 and 99),
  niveau jsonb not null,
  empreinte text not null unique,
  visible boolean not null default true,
  cree_le timestamptz not null default now()
);
create index niveaux_joueur on maree.niveaux (joueur);
create table maree.avis (
  niveau bigint not null references maree.niveaux(id) on delete cascade,
  joueur bigint not null references maree.joueurs(id) on delete cascade,
  quoi text not null check (quoi in ('coeur', 'reussi', 'signale')),
  primary key (niveau, joueur, quoi)
);
create index avis_joueur on maree.avis (joueur);
alter table maree.niveaux enable row level security;
alter table maree.avis enable row level security;
revoke all on all tables in schema maree from public, anon, authenticated;

create function maree.valide(n jsonb) returns boolean language plpgsql immutable set search_path = '' as $$
declare w int; h int;
begin
  if jsonb_typeof(n) <> 'object' or length(n::text) > 4000 then return false; end if;
  w := (n ->> 'w')::int; h := (n ->> 'h')::int;
  return coalesce(w between 1 and 10 and h between 1 and 10
    and jsonb_array_length(n -> 'g') = w * h
    and not exists (select 1 from jsonb_array_elements_text(n -> 'g') e where e::int not between 0 and 5)
    and jsonb_array_length(n -> 'd') between 1 and 3 and jsonb_array_length(n -> 'b') between 1 and 4
    and jsonb_array_length(n -> 's') between 0 and 40, false);
exception when others then return false;
end $$;

create function maree.fiche(v maree.niveaux, moi bigint) returns jsonb language sql stable set search_path = '' as $$
  select jsonb_build_object('id', v.id, 'a', v.a, 'b', v.b, 'niveau', v.niveau, 'auteur', (select nom from maree.joueurs where id = v.joueur), 'moi', coalesce(v.joueur = moi, false),
    'coeurs', (select count(*) from maree.avis where niveau = v.id and quoi = 'coeur'), 'reussis', (select count(*) from maree.avis where niveau = v.id and quoi = 'reussi'),
    'aime', exists (select 1 from maree.avis where niveau = v.id and joueur = moi and quoi = 'coeur')) $$;

create function public.maree_publier(p_code text, p_a int, p_b int, p_niveau jsonb) returns jsonb language plpgsql security definer set search_path = '' as $$
declare j bigint; i bigint;
begin
  select id into j from maree.joueurs where code_hash = maree.cle(p_code) for update;
  if j is null then return jsonb_build_object('erreur', 'code'); end if;
  if not maree.valide(p_niveau) or p_a is null or p_b is null or p_a not between 0 and 99 or p_b not between 0 and 99 then return jsonb_build_object('erreur', 'niveau'); end if;
  if (select count(*) from maree.niveaux where joueur = j and cree_le > now() - interval '1 day') >= 15 or (select count(*) from maree.niveaux where joueur = j) >= 200 then return jsonb_build_object('erreur', 'trop'); end if;
  begin insert into maree.niveaux (joueur, a, b, niveau, empreinte) values (j, p_a, p_b, p_niveau, md5((p_niveau - 's' - 'a')::text)) returning id into i;
  exception when unique_violation then return jsonb_build_object('erreur', 'double'); end;
  return jsonb_build_object('id', i);
end $$;

create function public.maree_niveaux(p_tri text default 'nouveau', p_code text default '') returns jsonb language sql stable security definer set search_path = '' as $$
  with m as (select (select id from maree.joueurs where code_hash = maree.cle(p_code)) moi),
  l as (select v, v.id, (select count(*) from maree.avis where niveau = v.id and quoi = 'coeur') c from maree.niveaux v, m where v.visible and (p_tri <> 'moi' or v.joueur = m.moi)),
  t as (select * from l order by case when p_tri = 'aime' then c else 0 end desc, id desc limit 60)
  select coalesce(jsonb_agg(maree.fiche(t.v, m.moi) order by case when p_tri = 'aime' then t.c else 0 end desc, t.id desc), '[]') from t, m $$;

create function public.maree_niveau(p_id bigint, p_code text default '') returns jsonb language sql stable security definer set search_path = '' as $$
  select maree.fiche(v, (select id from maree.joueurs where code_hash = maree.cle(p_code))) from maree.niveaux v where v.id = p_id and v.visible $$;

create function public.maree_avis(p_code text, p_id bigint, p_quoi text, p_oui boolean default true) returns jsonb language plpgsql security definer set search_path = '' as $$
declare j bigint;
begin
  select id into j from maree.joueurs where code_hash = maree.cle(p_code);
  if j is null then return jsonb_build_object('erreur', 'code'); end if;
  if p_quoi not in ('coeur', 'reussi', 'signale') or not exists (select 1 from maree.niveaux where id = p_id) then return jsonb_build_object('erreur', 'niveau'); end if;
  if p_oui then insert into maree.avis values (p_id, j, p_quoi) on conflict do nothing;
  elsif p_quoi = 'coeur' then delete from maree.avis where niveau = p_id and joueur = j and quoi = 'coeur'; end if;
  if p_quoi = 'signale' and (select count(*) from maree.avis where niveau = p_id and quoi = 'signale') >= 3 then update maree.niveaux set visible = false where id = p_id; end if;
  return jsonb_build_object('ok', true);
end $$;

create function public.maree_retirer(p_code text, p_id bigint) returns boolean language sql security definer set search_path = '' as
$$ with d as (delete from maree.niveaux where id = p_id and joueur = (select id from maree.joueurs where code_hash = maree.cle(p_code)) returning 1) select exists (select 1 from d) $$;

revoke all on function maree.valide(jsonb), maree.fiche(maree.niveaux, bigint), public.maree_publier(text, int, int, jsonb), public.maree_niveaux(text, text), public.maree_niveau(bigint, text), public.maree_avis(text, bigint, text, boolean), public.maree_retirer(text, bigint) from public, anon, authenticated;
grant execute on function public.maree_publier(text, int, int, jsonb), public.maree_niveaux(text, text), public.maree_niveau(bigint, text), public.maree_avis(text, bigint, text, boolean), public.maree_retirer(text, bigint) to anon, authenticated;
