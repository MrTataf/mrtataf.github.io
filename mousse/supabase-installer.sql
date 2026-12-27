-- Mousse : classement et sauvegarde en ligne.
-- Tout est dans le schéma « mousse » + 4 fonctions public.mousse_*. Pour tout enlever : supabase-effacer.sql
create schema mousse;
revoke all on schema mousse from public, anon, authenticated;

create table mousse.joueurs (
  id bigint generated always as identity primary key,
  nom text not null check (char_length(nom) between 2 and 14),
  code_hash bytea not null unique,
  scores jsonb not null default '{}',
  cree_le timestamptz not null default now(),
  vu_le timestamptz not null default now()
);
create unique index joueurs_nom on mousse.joueurs (lower(nom));
alter table mousse.joueurs enable row level security;
revoke all on all tables in schema mousse from public, anon, authenticated;

create function mousse.cle(p text) returns bytea language sql immutable set search_path = '' as
$$ select sha256(convert_to(upper(regexp_replace(coalesce(p, ''), '[^A-Za-z0-9]', '', 'g')), 'UTF8')) $$;

create function public.mousse_creer(p_nom text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare n text := trim(regexp_replace(coalesce(p_nom, ''), '[^[:alnum:] _.''-]', '', 'g')); a text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; b bytea := uuid_send(gen_random_uuid()); c text := ''; i int;
begin
  if char_length(n) not between 2 and 14 then return jsonb_build_object('erreur', 'nom'); end if;
  if (select count(*) from mousse.joueurs where cree_le > now() - interval '1 hour') >= 100 or (select count(*) from mousse.joueurs) >= 20000 then return jsonb_build_object('erreur', 'plein'); end if;
  foreach i in array array[0,1,2,3,4,5,10,11,12,13] loop c := c || substr(a, get_byte(b, i) % 32 + 1, 1); end loop;
  begin insert into mousse.joueurs (nom, code_hash) values (n, mousse.cle(c));
  exception when unique_violation then return jsonb_build_object('erreur', 'pris'); end;
  return jsonb_build_object('nom', n, 'code', c);
end $$;

-- fusionne les scores (on garde le meilleur de chaque niveau) et renvoie le résultat
create function public.mousse_sync(p_code text, p_scores jsonb default '{}') returns jsonb language plpgsql security definer set search_path = '' as $$
declare j mousse.joueurs; mini int[] := array[1,2,2,3,3,2,3,3,3,3,2,3,4,3,4,3,3,4,3,5]; s jsonb; k int; v int; o int;
begin
  select * into j from mousse.joueurs where code_hash = mousse.cle(p_code) for update;
  if not found then return jsonb_build_object('erreur', 'code'); end if;
  s := j.scores;
  if jsonb_typeof(p_scores) = 'object' then
    for k in 0..19 loop
      if (p_scores ->> k::text) ~ '^[0-9]{1,4}$' then
        v := greatest((p_scores ->> k::text)::int, mini[k + 1]); o := (s ->> k::text)::int;
        if o is null or v < o then s := s || jsonb_build_object(k::text, v); end if;
      end if;
    end loop;
  end if;
  update mousse.joueurs set scores = s, vu_le = now() where id = j.id;
  return jsonb_build_object('nom', j.nom, 'scores', s);
end $$;

create function public.mousse_classement() returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('nom', nom, 'eclats', eclats, 'gestes', gestes)), '[]') from (
    select j.nom, count(*) eclats, sum(e.value::int) gestes from mousse.joueurs j, jsonb_each_text(j.scores) e group by j.id, j.nom order by 2 desc, 3, min(j.cree_le) limit 50) t $$;

create function public.mousse_supprimer(p_code text) returns boolean language sql security definer set search_path = '' as
$$ with d as (delete from mousse.joueurs where code_hash = mousse.cle(p_code) returning 1) select exists (select 1 from d) $$;

revoke all on function mousse.cle(text), public.mousse_creer(text), public.mousse_sync(text, jsonb), public.mousse_classement(), public.mousse_supprimer(text) from public, anon, authenticated;
grant execute on function public.mousse_creer(text), public.mousse_sync(text, jsonb), public.mousse_classement(), public.mousse_supprimer(text) to anon, authenticated;
