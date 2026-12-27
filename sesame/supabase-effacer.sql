-- Efface toute la partie Supabase de Sésame (et rien d'autre). Les pseudos et scores en ligne sont perdus.
-- Le jeu continue de marcher : chaque téléphone garde sa progression.
-- Pour cacher aussi le bouton Classement : dans jeu.js, remplacer l'adresse de EN_LIGNE par ''.
drop function if exists public.sesame_creer(text), public.sesame_sync(text, jsonb), public.sesame_classement(), public.sesame_supprimer(text);
drop schema if exists sesame cascade;
