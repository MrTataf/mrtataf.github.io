-- Efface toute la partie Supabase de Cabosse (et rien d'autre). Les pseudos et scores en ligne sont perdus.
-- Le jeu continue de marcher : chaque téléphone garde sa progression.
drop function if exists public.cabosse_creer(text), public.cabosse_sync(text, jsonb), public.cabosse_classement(int, text), public.cabosse_supprimer(text);
drop schema if exists cabosse cascade;
