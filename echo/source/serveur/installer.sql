-- ÉCHO : comptes facultatifs, défi du jour, salles des joueurs.
-- Tout est dans le schéma « echo » et les fonctions public.echo_*. Pour tout enlever : effacer.sql
create schema echo;
revoke all on schema echo from public, anon, authenticated;
create table echo.joueurs (id bigint generated always as identity primary key, nom text not null check (char_length(nom) between 2 and 14), code_hash bytea not null unique, faits jsonb not null default '{}', cree_le timestamptz not null default now(), vu_le timestamptz not null default now());
create unique index joueurs_nom on echo.joueurs (lower(nom));
create table echo.jours (jour int not null, joueur bigint not null references echo.joueurs(id) on delete cascade, echos smallint not null check (echos between 0 and 5), actions int not null check (actions between 1 and 1200), temps int not null check (temps between 1 and 86400), primary key (jour, joueur));
create index jours_joueur on echo.jours (joueur);
create index jours_ordre on echo.jours (jour, echos, actions, temps);
create table echo.niveaux (id bigint generated always as identity primary key, joueur bigint not null references echo.joueurs(id) on delete cascade, a smallint not null check (a between 0 and 15), b smallint not null check (b between 0 and 15), niveau jsonb not null check (length(niveau::text) < 9000), empreinte text not null unique, visible boolean not null default true, cree_le timestamptz not null default now());
create index niveaux_joueur on echo.niveaux (joueur);
create table echo.avis (niveau bigint not null references echo.niveaux(id) on delete cascade, joueur bigint not null references echo.joueurs(id) on delete cascade, quoi text not null check (quoi in ('coeur', 'reussi', 'signale')), primary key (niveau, joueur, quoi));
create index avis_joueur on echo.avis (joueur);
alter table echo.joueurs enable row level security;
alter table echo.jours enable row level security;
alter table echo.niveaux enable row level security;
alter table echo.avis enable row level security;
revoke all on all tables in schema echo from public, anon, authenticated;

create function echo.cle(p text) returns bytea language sql immutable set search_path = '' as $$ select sha256(convert_to(upper(regexp_replace(coalesce(p, ''), '[^A-Za-z0-9]', '', 'g')), 'UTF8')) $$;
create function echo.qui(p text) returns bigint language sql stable set search_path = '' as $$ select id from echo.joueurs where code_hash = echo.cle(p) $$;

create function public.echo_creer(p_nom text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare n text := trim(regexp_replace(coalesce(p_nom, ''), '[^[:alnum:] _.''-]', '', 'g')); a text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; b bytea := uuid_send(gen_random_uuid()); c text := ''; i int;
begin
  if char_length(n) not between 2 and 14 then return jsonb_build_object('erreur', 'nom'); end if;
  if (select count(*) from echo.joueurs where cree_le > now() - interval '1 hour') >= 100 or (select count(*) from echo.joueurs) >= 20000 then return jsonb_build_object('erreur', 'plein'); end if;
  foreach i in array array[0,1,2,3,4,5,10,11,12,13] loop c := c || substr(a, get_byte(b, i) % 32 + 1, 1); end loop;
  begin insert into echo.joueurs (nom, code_hash) values (n, echo.cle(c)); exception when unique_violation then return jsonb_build_object('erreur', 'pris'); end;
  return jsonb_build_object('nom', n, 'code', c);
end $$;

-- progression de la campagne : numéro du niveau -> [ÉCHOS, actions, étoile d'optimisation] ; on garde toujours le meilleur
create function public.echo_sync(p_code text, p_faits jsonb default '{}') returns jsonb language plpgsql security definer set search_path = '' as $$
declare j echo.joueurs; s jsonb; k int; t text; e int; a int; o int; e0 int; a0 int;
begin
  select * into j from echo.joueurs where code_hash = echo.cle(p_code) for update;
  if not found then return jsonb_build_object('erreur', 'code'); end if;
  s := j.faits;
  if jsonb_typeof(p_faits) = 'object' and length(p_faits::text) < 6000 then
    for k in 0..99 loop t := k::text;
      if (p_faits -> t ->> 0) ~ '^[0-5]$' and (p_faits -> t ->> 1) ~ '^[0-9]{1,4}$' and (p_faits -> t ->> 2) ~ '^[01]$' then
        e := (p_faits -> t ->> 0)::int; a := (p_faits -> t ->> 1)::int; o := (p_faits -> t ->> 2)::int; e0 := (s -> t ->> 0)::int; a0 := (s -> t ->> 1)::int;
        if e0 is not null then o := greatest(o, (s -> t ->> 2)::int); if e0 < e or (e0 = e and a0 < a) then e := e0; a := a0; end if; end if;
        s := s || jsonb_build_object(t, jsonb_build_array(e, a, o));
      end if;
    end loop;
  end if;
  update echo.joueurs set faits = s, vu_le = now() where id = j.id;
  return jsonb_build_object('nom', j.nom, 'faits', s);
end $$;
create function public.echo_supprimer(p_code text) returns boolean language sql security definer set search_path = '' as $$ with d as (delete from echo.joueurs where code_hash = echo.cle(p_code) returning 1) select exists (select 1 from d) $$;

-- Classements. Jour : ÉCHOS, puis actions, puis temps. Semaine et historique : 100 points au premier du jour, 10 de moins par rang, 10 au minimum.
create function public.echo_classement(p_quoi text, p_jour int, p_code text default '') returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare moi bigint := echo.qui(p_code); r jsonb;
begin
  if p_quoi = 'jour' then
    with c as (select x.*, j.nom, rank() over (order by echos, actions, temps) rg from echo.jours x join echo.joueurs j on j.id = x.joueur where jour = p_jour)
    select jsonb_agg(jsonb_build_object('r', rg, 'nom', nom, 'e', echos, 'a', actions, 't', temps, 'moi', coalesce(joueur = moi, false)) order by rg, nom) into r from (select * from c where rg <= 50 or joueur = moi order by rg limit 60) z;
  else
    with c as (select joueur, greatest(10, 110 - 10 * rank() over (partition by jour order by echos, actions, temps)) p from echo.jours where p_quoi = 'tout' or (jour > p_jour - 7 and jour <= p_jour)),
    s as (select joueur, sum(p) pts, rank() over (order by sum(p) desc) rg from c group by joueur)
    select jsonb_agg(jsonb_build_object('r', rg, 'nom', nom, 'pts', pts, 'moi', coalesce(joueur = moi, false)) order by rg, nom) into r from (select s.*, j.nom from s join echo.joueurs j on j.id = s.joueur where rg <= 50 or joueur = moi order by rg limit 60) z;
  end if;
  return coalesce(r, '[]');
end $$;

create function echo.fiche(v echo.niveaux, moi bigint) returns jsonb language sql stable set search_path = '' as $$
  select jsonb_build_object('id', v.id, 'a', v.a, 'b', v.b, 'niveau', v.niveau, 'auteur', (select nom from echo.joueurs where id = v.joueur), 'coeurs', (select count(*) from echo.avis where niveau = v.id and quoi = 'coeur'), 'reussis', (select count(*) from echo.avis where niveau = v.id and quoi = 'reussi'), 'aime', exists (select 1 from echo.avis where niveau = v.id and joueur = moi and quoi = 'coeur')) $$;
create function public.echo_niveaux(p_tri text default 'nouveau', p_code text default '') returns jsonb language sql stable security definer set search_path = '' as $$
  with m as (select echo.qui(p_code) moi), l as (select v, v.id, (select count(*) from echo.avis where niveau = v.id and quoi = 'coeur') c from echo.niveaux v where v.visible), t as (select * from l order by case when p_tri = 'aime' then c else 0 end desc, id desc limit 60)
  select coalesce(jsonb_agg(echo.fiche(t.v, m.moi) order by case when p_tri = 'aime' then t.c else 0 end desc, t.id desc), '[]') from t, m $$;
create function public.echo_niveau(p_id bigint, p_code text default '') returns jsonb language sql stable security definer set search_path = '' as $$ select echo.fiche(v, echo.qui(p_code)) from echo.niveaux v where v.id = p_id and v.visible $$;
create function public.echo_avis(p_code text, p_id bigint, p_quoi text, p_oui boolean default true) returns jsonb language plpgsql security definer set search_path = '' as $$
declare j bigint := echo.qui(p_code);
begin
  if j is null then return jsonb_build_object('erreur', 'code'); end if;
  if p_quoi is null or p_quoi not in ('coeur', 'signale') or not exists (select 1 from echo.niveaux where id = p_id) then return jsonb_build_object('erreur', 'niveau'); end if;
  if p_oui then insert into echo.avis values (p_id, j, p_quoi) on conflict do nothing; elsif p_quoi = 'coeur' then delete from echo.avis where niveau = p_id and joueur = j and quoi = 'coeur'; end if;
  if p_quoi = 'signale' and (select count(*) from echo.avis where niveau = p_id and quoi = 'signale') >= 3 then update echo.niveaux set visible = false where id = p_id; end if;
  return jsonb_build_object('ok', true);
end $$;
create function public.echo_retirer(p_code text, p_id bigint) returns boolean language sql security definer set search_path = '' as $$ with d as (delete from echo.niveaux where id = p_id and joueur = echo.qui(p_code) returning 1) select exists (select 1 from d) $$;

-- Réservées au serveur (fonction echo-jeu), qui a rejoué la partie avant d'appeler.
create function public.echo_note_jour(p_code text, p_jour int, p_echos int, p_actions int, p_temps int) returns jsonb language plpgsql security definer set search_path = '' as $$
declare j bigint := echo.qui(p_code);
begin
  if j is null then return jsonb_build_object('erreur', 'code'); end if;
  insert into echo.jours values (p_jour, j, p_echos, p_actions, p_temps) on conflict (jour, joueur) do update set echos = excluded.echos, actions = excluded.actions, temps = excluded.temps where (excluded.echos, excluded.actions, excluded.temps) < (jours.echos, jours.actions, jours.temps);
  return jsonb_build_object('ok', true);
end $$;
create function public.echo_publie(p_code text, p_a int, p_b int, p_niveau jsonb) returns jsonb language plpgsql security definer set search_path = '' as $$
declare j bigint; i bigint;
begin
  select id into j from echo.joueurs where code_hash = echo.cle(p_code) for update;
  if j is null then return jsonb_build_object('erreur', 'code'); end if;
  if (select count(*) from echo.niveaux where joueur = j and cree_le > now() - interval '1 day') >= 15 or (select count(*) from echo.niveaux where joueur = j) >= 200 then return jsonb_build_object('erreur', 'trop'); end if;
  begin insert into echo.niveaux (joueur, a, b, niveau, empreinte) values (j, p_a, p_b, p_niveau, md5(p_niveau::text)) returning id into i; exception when unique_violation then return jsonb_build_object('erreur', 'double'); end;
  return jsonb_build_object('id', i);
end $$;
create function public.echo_reussi(p_code text, p_id bigint) returns jsonb language plpgsql security definer set search_path = '' as $$
declare j bigint := echo.qui(p_code);
begin if j is null then return jsonb_build_object('erreur', 'code'); end if; insert into echo.avis values (p_id, j, 'reussi') on conflict do nothing; return jsonb_build_object('ok', true); end $$;

revoke all on all functions in schema echo from public, anon, authenticated;
revoke all on function public.echo_creer(text), public.echo_sync(text, jsonb), public.echo_supprimer(text), public.echo_classement(text, int, text), public.echo_niveaux(text, text), public.echo_niveau(bigint, text), public.echo_avis(text, bigint, text, boolean), public.echo_retirer(text, bigint), public.echo_note_jour(text, int, int, int, int), public.echo_publie(text, int, int, jsonb), public.echo_reussi(text, bigint) from public, anon, authenticated;
grant execute on function public.echo_creer(text), public.echo_sync(text, jsonb), public.echo_supprimer(text), public.echo_classement(text, int, text), public.echo_niveaux(text, text), public.echo_niveau(bigint, text), public.echo_avis(text, bigint, text, boolean), public.echo_retirer(text, bigint) to anon, authenticated;
grant execute on function public.echo_niveau(bigint, text), public.echo_note_jour(text, int, int, int, int), public.echo_publie(text, int, int, jsonb), public.echo_reussi(text, bigint) to service_role;
