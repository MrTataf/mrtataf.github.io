-- Efface toute la partie Supabase de Papattes (et rien d'autre). Les pseudos et scores en ligne sont perdus.
-- Le jeu continue de marcher : chaque téléphone garde sa progression.
-- Pour cacher aussi le bouton du classement : dans index.html, remplacer l'adresse de EN_LIGNE par ''.
drop function if exists public.papattes_creer(text), public.papattes_sync(text, jsonb), public.papattes_classement(int, text), public.papattes_supprimer(text);
drop schema if exists papattes cascade;
