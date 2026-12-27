-- Papattes : classement mondial et sauvegarde. Tout est rangé dans le schéma "papattes".
create schema papattes;
revoke all on schema papattes from public, anon, authenticated;
create table papattes.joueurs (
  id bigint generated always as identity primary key,
  nom text not null,
  code_hash bytea not null unique,
  scores jsonb not null default '{}'::jsonb,
  etoiles jsonb not null default '[0,0,0,0,0,0,0,0,0,0,0,0,0]'::jsonb,
  pieces int not null default 0,
  achats jsonb not null default '[0]'::jsonb,
  cree_le timestamptz not null default now(),
  vu_le timestamptz not null default now()
);
create unique index joueurs_nom on papattes.joueurs (lower(nom));
alter table papattes.joueurs enable row level security;

create function papattes.cle(p text) returns bytea language sql immutable set search_path to '' as
$$ select sha256(convert_to(upper(regexp_replace(coalesce(p, ''), '[^A-Za-z0-9]', '', 'g')), 'UTF8')) $$;

create function public.papattes_creer(p_nom text) returns jsonb language plpgsql security definer set search_path to '' as $$
declare n text := trim(regexp_replace(coalesce(p_nom, ''), '[^[:alnum:] _.''-]', '', 'g')); a text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; b bytea := uuid_send(gen_random_uuid()); c text := ''; i int;
begin
  if char_length(n) not between 2 and 14 then return jsonb_build_object('erreur', 'nom'); end if;
  if (select count(*) from papattes.joueurs where cree_le > now() - interval '1 hour') >= 200 or (select count(*) from papattes.joueurs) >= 20000 then return jsonb_build_object('erreur', 'plein'); end if;
  foreach i in array array[0,1,2,3,4,5,10,11,12,13] loop c := c || substr(a, get_byte(b, i) % 32 + 1, 1); end loop;
  begin insert into papattes.joueurs (nom, code_hash) values (n, papattes.cle(c));
  exception when unique_violation then return jsonb_build_object('erreur', 'pris'); end;
  return jsonb_build_object('nom', n, 'code', c);
end $$;

-- p_partie vide : renvoie la sauvegarde. Sinon : garde le meilleur des deux.
create function public.papattes_sync(p_code text, p_partie jsonb default null) returns jsonb language plpgsql security definer set search_path to '' as $$
declare j papattes.joueurs; s jsonb; e jsonb; a jsonb; k text; v text; i int; n int;
begin
  select * into j from papattes.joueurs where code_hash = papattes.cle(p_code) for update;
  if not found then return jsonb_build_object('erreur', 'code'); end if;
  if jsonb_typeof(p_partie) = 'object' and pg_column_size(p_partie) < 6000 then
    s := j.scores; e := '[]'; a := j.achats;
    if jsonb_typeof(p_partie -> 'bs') = 'object' then
      for k, v in select * from jsonb_each_text(p_partie -> 'bs') loop
        if k ~ '^([0-9]|1[0-2])_[0-2]$' and v ~ '^[0-9]{1,6}$' then
          if v::int <= 300000 and v::int > coalesce((s ->> k)::int, 0) then s := s || jsonb_build_object(k, v::int); end if;
        end if;
      end loop;
    end if;
    for i in 0..12 loop
      v := p_partie -> 'st' ->> i; n := (j.etoiles ->> i)::int;
      if v ~ '^[0-3]$' then n := greatest(n, v::int); end if;
      e := e || to_jsonb(n);
    end loop;
    if jsonb_typeof(p_partie -> 'own') = 'array' then
      select coalesce(jsonb_agg(distinct x::int), '[0]') into a from (select jsonb_array_elements_text(j.achats) x union select jsonb_array_elements_text(p_partie -> 'own')) t where x ~ '^[0-9]$';
    end if;
    v := p_partie ->> 'co';
    update papattes.joueurs set scores = s, etoiles = e, achats = a, vu_le = now(), pieces = case when v ~ '^[0-9]{1,6}$' then v::int else pieces end where id = j.id returning * into j;
  end if;
  return jsonb_build_object('nom', j.nom, 'bs', j.scores, 'st', j.etoiles, 'co', j.pieces, 'own', j.achats);
end $$;

-- p_niveau vide : classement général (somme des meilleurs scores de chaque niveau)
create function public.papattes_classement(p_niveau int default null, p_code text default null) returns jsonb language sql stable security definer set search_path to '' as $$
  with b as (
    select j.id, split_part(e.key, '_', 1)::int niv, max(e.value::int) pts from papattes.joueurs j, jsonb_each_text(j.scores) e
    where p_niveau is null or split_part(e.key, '_', 1)::int = p_niveau group by 1, 2
  ), t as (select id, sum(pts)::int pts from b group by id),
  r as (select t.id, j.nom, t.pts, row_number() over (order by t.pts desc, j.cree_le) rang from t join papattes.joueurs j using (id)),
  m as (select r.* from r join papattes.joueurs j using (id) where p_code is not null and j.code_hash = papattes.cle(p_code))
  select jsonb_build_object(
    'top', coalesce((select jsonb_agg(jsonb_build_object('nom', nom, 'pts', pts, 'moi', id in (select id from m)) order by rang) from r where rang <= 50), '[]'),
    'moi', (select jsonb_build_object('nom', nom, 'pts', pts, 'rang', rang) from m))
$$;

create function public.papattes_supprimer(p_code text) returns boolean language sql security definer set search_path to '' as
$$ with d as (delete from papattes.joueurs where code_hash = papattes.cle(p_code) returning 1) select exists (select 1 from d) $$;

revoke all on function public.papattes_creer(text), public.papattes_sync(text, jsonb), public.papattes_classement(int, text), public.papattes_supprimer(text) from public, authenticated;
grant execute on function public.papattes_creer(text), public.papattes_sync(text, jsonb), public.papattes_classement(int, text), public.papattes_supprimer(text) to anon;
notify pgrst, 'reload schema';
