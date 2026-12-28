-- Efface toute la partie Supabase de Grande Marée (et rien d'autre). Les pseudos et scores en ligne sont perdus.
-- Le jeu continue de marcher : chaque téléphone garde sa progression.
-- Pour cacher aussi le bouton Classement : mettre « hidden » sur le bouton btop de index.html.
drop function if exists public.maree_creer(text), public.maree_sync(text, jsonb), public.maree_classement(), public.maree_supprimer(text);
drop schema if exists maree cascade;
