-- Efface toute la partie Supabase de Mousse (et rien d'autre). Les pseudos et scores en ligne sont perdus.
-- Le jeu continue de marcher : chaque téléphone garde sa progression.
-- Pour cacher aussi le bouton Classement : dans index.html, remplacer l'adresse de EN_LIGNE par ''.
drop function if exists public.mousse_creer(text), public.mousse_sync(text, jsonb), public.mousse_classement(), public.mousse_supprimer(text);
drop schema if exists mousse cascade;
