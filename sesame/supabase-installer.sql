-- Sésame : classement et sauvegarde en ligne.
-- Tout est dans le schéma « sesame » + 4 fonctions public.sesame_*. Pour tout enlever : supabase-effacer.sql
create schema sesame;
revoke all on schema sesame from public, anon, authenticated;

create table sesame.joueurs (
  id bigint generated always as identity primary key,
  nom text not null check (char_length(nom) between 2 and 14),
  code_hash bytea not null unique,
  faits jsonb not null default '{}', -- numéro de porte (0 à 999) -> 1 ouverte avec aide, 2 ouverte seul
  cree_le timestamptz not null default now(),
  vu_le timestamptz not null default now()
);
create unique index joueurs_nom on sesame.joueurs (lower(nom));
alter table sesame.joueurs enable row level security;
revoke all on all tables in schema sesame from public, anon, authenticated;

create function sesame.cle(p text) returns bytea language sql immutable set search_path = '' as
$$ select sha256(convert_to(upper(regexp_replace(coalesce(p, ''), '[^A-Za-z0-9]', '', 'g')), 'UTF8')) $$;

create function public.sesame_creer(p_nom text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare n text := trim(regexp_replace(coalesce(p_nom, ''), '[^[:alnum:] _.''-]', '', 'g')); a text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; b bytea := uuid_send(gen_random_uuid()); c text := ''; i int;
begin
  if char_length(n) not between 2 and 14 then return jsonb_build_object('erreur', 'nom'); end if;
  if (select count(*) from sesame.joueurs where cree_le > now() - interval '1 hour') >= 100 or (select count(*) from sesame.joueurs) >= 20000 then return jsonb_build_object('erreur', 'plein'); end if;
  foreach i in array array[0,1,2,3,4,5,10,11,12,13] loop c := c || substr(a, get_byte(b, i) % 32 + 1, 1); end loop;
  begin insert into sesame.joueurs (nom, code_hash) values (n, sesame.cle(c));
  exception when unique_violation then return jsonb_build_object('erreur', 'pris'); end;
  return jsonb_build_object('nom', n, 'code', c);
end $$;

create function public.sesame_sync(p_code text, p_faits jsonb default '{}') returns jsonb language plpgsql security definer set search_path = '' as $$
declare j sesame.joueurs; s jsonb; k int; v int;
begin
  select * into j from sesame.joueurs where code_hash = sesame.cle(p_code) for update;
  if not found then return jsonb_build_object('erreur', 'code'); end if;
  s := j.faits;
  if jsonb_typeof(p_faits) = 'object' then
    for k in 0..999 loop
      if (p_faits ->> k::text) in ('1', '2') then
        v := (p_faits ->> k::text)::int;
        if v > coalesce((s ->> k::text)::int, 0) then s := s || jsonb_build_object(k::text, v); end if;
      end if;
    end loop;
  end if;
  update sesame.joueurs set faits = s, vu_le = now() where id = j.id;
  return jsonb_build_object('nom', j.nom, 'faits', s);
end $$;

create function public.sesame_classement() returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('nom', nom, 'portes', portes, 'etoiles', etoiles) order by portes desc, etoiles desc, cree_le), '[]') from (
    select j.nom, j.cree_le, count(*) portes, count(*) filter (where e.value = '2') etoiles from sesame.joueurs j, jsonb_each_text(j.faits) e group by j.id order by 3 desc, 4 desc, 2 limit 50) t $$;

create function public.sesame_supprimer(p_code text) returns boolean language sql security definer set search_path = '' as
$$ with d as (delete from sesame.joueurs where code_hash = sesame.cle(p_code) returning 1) select exists (select 1 from d) $$;

revoke all on function sesame.cle(text), public.sesame_creer(text), public.sesame_sync(text, jsonb), public.sesame_classement(), public.sesame_supprimer(text) from public, anon, authenticated;
grant execute on function public.sesame_creer(text), public.sesame_sync(text, jsonb), public.sesame_classement(), public.sesame_supprimer(text) to anon, authenticated;
