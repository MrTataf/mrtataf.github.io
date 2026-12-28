-- Efface toute la partie Supabase de Grande Marée (et rien d'autre). Les pseudos, scores et niveaux partagés sont perdus.
-- Le jeu continue de marcher : chaque téléphone garde sa progression.
-- Pour cacher aussi le bouton Classement : mettre « hidden » sur le bouton btop de index.html.
drop function if exists public.maree_creer(text), public.maree_sync(text, jsonb), public.maree_classement(), public.maree_supprimer(text), public.maree_publier(text, int, int, jsonb), public.maree_niveaux(text, text), public.maree_niveau(bigint, text), public.maree_avis(text, bigint, text, boolean), public.maree_retirer(text, bigint);
drop schema if exists maree cascade;
