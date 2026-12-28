-- Efface toute la partie Supabase de Nain Porte Quoi ! (et rien d'autre). Les pseudos et scores en ligne sont perdus.
-- Le jeu continue de marcher : chaque téléphone garde sa progression.
drop function if exists public.nains_creer(text), public.nains_sync(text, jsonb, jsonb, jsonb), public.nains_classement(), public.nains_supprimer(text);
drop schema if exists nains cascade;
