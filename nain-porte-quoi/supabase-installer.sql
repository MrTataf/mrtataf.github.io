-- Nain Porte Quoi ! : concours de la plus grosse citrouille et sauvegarde en ligne.
-- Tout est dans le schéma « nains » + les fonctions public.nains_*. Pour tout enlever : supabase-effacer.sql
create schema nains;
revoke all on schema nains from public, anon, authenticated;

create table nains.joueurs (
  id bigint generated always as identity primary key,
  nom text not null check (char_length(nom) between 2 and 14),
  code_hash bytea not null unique,
  e jsonb not null default '{}', -- niveau (0 à 59) -> étoiles (1 à 3)
  v jsonb not null default '{}', -- monde (0 à 5) -> meilleure vague en nuit blanche
  c jsonb not null default '{}', -- améliorations de la cabane
  cree_le timestamptz not null default now(),
  vu_le timestamptz not null default now()
);
create unique index joueurs_nom on nains.joueurs (lower(nom));
alter table nains.joueurs enable row level security;
revoke all on all tables in schema nains from public, anon, authenticated;

create function nains.cle(p text) returns bytea language sql immutable set search_path = '' as
$$ select sha256(convert_to(upper(regexp_replace(coalesce(p, ''), '[^A-Za-z0-9]', '', 'g')), 'UTF8')) $$;

create function nains.kg(e jsonb, v jsonb) returns int language sql immutable set search_path = '' as $$
  select 5 + coalesce((select sum(x.value::int * (2 + x.key::int / 10)) from jsonb_each_text(e) x), 0)::int + coalesce((select sum(3 * x.value::int) from jsonb_each_text(v) x), 0)::int $$;

create function public.nains_creer(p_nom text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare n text := trim(regexp_replace(coalesce(p_nom, ''), '[^[:alnum:] _.''-]', '', 'g')); a text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; b bytea := uuid_send(gen_random_uuid()); c text := ''; i int;
begin
  if char_length(n) not between 2 and 14 then return jsonb_build_object('erreur', 'nom'); end if;
  if (select count(*) from nains.joueurs where cree_le > now() - interval '1 hour') >= 100 or (select count(*) from nains.joueurs) >= 20000 then return jsonb_build_object('erreur', 'plein'); end if;
  foreach i in array array[0,1,2,3,4,5,10,11,12,13] loop c := c || substr(a, get_byte(b, i) % 32 + 1, 1); end loop;
  begin insert into nains.joueurs (nom, code_hash) values (n, nains.cle(c));
  exception when unique_violation then return jsonb_build_object('erreur', 'pris'); end;
  return jsonb_build_object('nom', n, 'code', c);
end $$;

create function public.nains_sync(p_code text, p_e jsonb default '{}', p_v jsonb default '{}', p_c jsonb default '{}') returns jsonb language plpgsql security definer set search_path = '' as $$
declare j nains.joueurs; k int; t text; s text; cab jsonb := '{}';
begin
  select * into j from nains.joueurs where code_hash = nains.cle(p_code) for update;
  if not found then return jsonb_build_object('erreur', 'code'); end if;
  if jsonb_typeof(p_e) = 'object' then for k in 0..59 loop t := k::text; s := p_e ->> t;
    if s ~ '^[1-3]$' then j.e := j.e || jsonb_build_object(t, greatest(s::int, coalesce((j.e ->> t)::int, 0))); end if; end loop; end if;
  if jsonb_typeof(p_v) = 'object' then for k in 0..5 loop t := k::text; s := p_v ->> t;
    if s ~ '^[0-9]{1,3}$' then j.v := j.v || jsonb_build_object(t, greatest(s::int, coalesce((j.v ->> t)::int, 0))); end if; end loop; end if;
  if jsonb_typeof(p_c) = 'object' then foreach t in array array['depart','vies','gains','outils','chance','fronde','chou','eau','abeille','feu','elec','son','loin'] loop s := p_c ->> t;
    if s ~ '^[1-5]$' then cab := cab || jsonb_build_object(t, s::int); end if; end loop; if cab <> '{}' then j.c := cab; end if; end if;
  update nains.joueurs set e = j.e, v = j.v, c = j.c, vu_le = now() where id = j.id;
  return jsonb_build_object('nom', j.nom, 'e', j.e, 'v', j.v, 'c', j.c);
end $$;

create function public.nains_classement() returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('nom', nom, 'kg', kg) order by kg desc, cree_le), '[]') from (select nom, cree_le, nains.kg(e, v) kg from nains.joueurs order by 3 desc, 2 limit 50) q $$;

create function public.nains_supprimer(p_code text) returns boolean language sql security definer set search_path = '' as
$$ with d as (delete from nains.joueurs where code_hash = nains.cle(p_code) returning 1) select exists (select 1 from d) $$;

revoke all on function nains.cle(text), nains.kg(jsonb, jsonb), public.nains_creer(text), public.nains_sync(text, jsonb, jsonb, jsonb), public.nains_classement(), public.nains_supprimer(text) from public, anon, authenticated;
grant execute on function public.nains_creer(text), public.nains_sync(text, jsonb, jsonb, jsonb), public.nains_classement(), public.nains_supprimer(text) to anon, authenticated;
