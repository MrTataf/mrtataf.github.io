-- Grande Marée : classement et sauvegarde en ligne.
-- Tout est dans le schéma « maree » + 4 fonctions public.maree_*. Pour tout enlever : supabase-effacer.sql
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
