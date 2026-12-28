-- Cabosse : classement mondial et sauvegarde. Tout est rangé dans le schéma "cabosse".
create schema cabosse;
revoke all on schema cabosse from public, anon, authenticated;
create table cabosse.joueurs (
  id bigint generated always as identity primary key,
  nom text not null,
  code_hash bytea not null unique,
  etoiles jsonb not null default '{}'::jsonb,
  temps jsonb not null default '{}'::jsonb,
  pieces int not null default 0,
  garage jsonb not null default '[0]'::jsonb,
  reglages jsonb not null default '{}'::jsonb,
  cree_le timestamptz not null default now(),
  vu_le timestamptz not null default now()
);
create unique index joueurs_nom on cabosse.joueurs (lower(nom));
alter table cabosse.joueurs enable row level security;
revoke all on cabosse.joueurs from public, anon, authenticated;

create function cabosse.cle(p text) returns bytea language sql immutable set search_path to '' as
$$ select sha256(convert_to(upper(regexp_replace(coalesce(p, ''), '[^A-Za-z0-9]', '', 'g')), 'UTF8')) $$;

create function public.cabosse_creer(p_nom text) returns jsonb language plpgsql security definer set search_path to '' as $$
declare n text := trim(regexp_replace(coalesce(p_nom, ''), '[^[:alnum:] _.''-]', '', 'g')); a text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; b bytea := uuid_send(gen_random_uuid()); c text := ''; i int;
begin
  if char_length(n) not between 2 and 14 then return jsonb_build_object('erreur', 'nom'); end if;
  if (select count(*) from cabosse.joueurs where cree_le > now() - interval '1 hour') >= 200 or (select count(*) from cabosse.joueurs) >= 20000 then return jsonb_build_object('erreur', 'plein'); end if;
  foreach i in array array[0,1,2,3,4,5,10,11,12,13] loop c := c || substr(a, get_byte(b, i) % 32 + 1, 1); end loop;
  begin insert into cabosse.joueurs (nom, code_hash) values (n, cabosse.cle(c));
  exception when unique_violation then return jsonb_build_object('erreur', 'pris'); end;
  return jsonb_build_object('nom', n, 'code', c);
end $$;

-- p_partie vide : renvoie la sauvegarde. Sinon : garde le meilleur des deux.
create function public.cabosse_sync(p_code text, p_partie jsonb default null) returns jsonb language plpgsql security definer set search_path to '' as $$
declare j cabosse.joueurs; s jsonb; b jsonb; g jsonb; r jsonb; q jsonb; k text; v text; i int; x int;
begin
  select * into j from cabosse.joueurs where code_hash = cabosse.cle(p_code) for update;
  if not found then return jsonb_build_object('erreur', 'code'); end if;
  if jsonb_typeof(p_partie) = 'object' and pg_column_size(p_partie) < 12000 then
    s := j.etoiles; b := j.temps; g := j.garage; r := j.reglages;
    if jsonb_typeof(p_partie -> 'b') = 'object' and jsonb_typeof(p_partie -> 's') = 'object' then
      for k, v in select * from jsonb_each_text(p_partie -> 'b') loop
        if k ~ '^([1-9]|[1-9][0-9]|1[0-4][0-9]|150)$' and v ~ '^[0-9]{1,4}(\.[0-9]{1,3})?$' and (p_partie -> 's' ->> k) ~ '^[1-3]$' then
          if v::numeric >= 6 then
            b := b || jsonb_build_object(k, least(v::numeric, coalesce((b ->> k)::numeric, 99999)));
            s := s || jsonb_build_object(k, greatest((p_partie -> 's' ->> k)::int, coalesce((s ->> k)::int, 0)));
          end if;
        end if;
      end loop;
    end if;
    if jsonb_typeof(p_partie -> 'own') = 'array' then
      select coalesce(jsonb_agg(distinct t.y::int), '[0]') into g from (select jsonb_array_elements_text(j.garage) y union select jsonb_array_elements_text(p_partie -> 'own')) t where t.y ~ '^[0-9]$';
    end if;
    if jsonb_typeof(p_partie -> 'up') = 'object' then
      for k, q in select * from jsonb_each(p_partie -> 'up') loop
        if k ~ '^[0-9]$' and jsonb_typeof(q) = 'array' then
          r := r || jsonb_build_object(k, (select jsonb_agg(greatest(case when q ->> n ~ '^[0-5]$' then (q ->> n)::int else 0 end, coalesce((r -> k ->> n)::int, 0)) order by n) from generate_series(0, 2) n));
        end if;
      end loop;
    end if;
    v := p_partie ->> 'c';
    update cabosse.joueurs set etoiles = s, temps = b, garage = g, reglages = r, vu_le = now(), pieces = case when v ~ '^[0-9]{1,7}$' then v::int else pieces end where id = j.id returning * into j;
  end if;
  return jsonb_build_object('nom', j.nom, 's', j.etoiles, 'b', j.temps, 'c', j.pieces, 'own', j.garage, 'up', j.reglages);
end $$;

-- p_niveau vide : classement aux étoiles (puis au temps total). Sinon : meilleurs temps du niveau.
create function public.cabosse_classement(p_niveau int default null, p_code text default null) returns jsonb language sql stable security definer set search_path to '' as $$
  with t as (
    select j.id, j.nom, j.cree_le, case when p_niveau is null then (select coalesce(sum(e.value::int), 0) from jsonb_each_text(j.etoiles) e) end et,
      case when p_niveau is null then (select coalesce(sum(e.value::numeric), 0) from jsonb_each_text(j.temps) e) else (j.temps ->> p_niveau::text)::numeric end tp
    from cabosse.joueurs j
  ), r as (select *, row_number() over (order by et desc nulls last, tp, cree_le) rang from t where (p_niveau is null and et > 0) or (p_niveau is not null and tp is not null)),
  m as (select r.* from r join cabosse.joueurs j using (id) where p_code is not null and j.code_hash = cabosse.cle(p_code))
  select jsonb_build_object(
    'top', coalesce((select jsonb_agg(jsonb_build_object('nom', nom, 'et', et, 'tp', tp, 'rang', rang, 'moi', id in (select id from m)) order by rang) from r where rang <= 50), '[]'),
    'moi', (select jsonb_build_object('nom', nom, 'et', et, 'tp', tp, 'rang', rang) from m))
$$;

create function public.cabosse_supprimer(p_code text) returns boolean language sql security definer set search_path to '' as
$$ with d as (delete from cabosse.joueurs where code_hash = cabosse.cle(p_code) returning 1) select exists (select 1 from d) $$;

revoke all on function public.cabosse_creer(text), public.cabosse_sync(text, jsonb), public.cabosse_classement(int, text), public.cabosse_supprimer(text), cabosse.cle(text) from public, anon, authenticated;
grant execute on function public.cabosse_creer(text), public.cabosse_sync(text, jsonb), public.cabosse_classement(int, text), public.cabosse_supprimer(text) to anon;
