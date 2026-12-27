-- Efface toute la partie Supabase de BONG Factory (et rien d'autre). Pseudos et temps en ligne perdus.
-- Les 300 niveaux continuent de marcher ; seul le classement du défi du jour disparaît.
drop function if exists public.usine_creer(text), public.usine_debut(text), public.usine_fini(text, date, int), public.usine_classement(text), public.usine_supprimer(text);
drop schema if exists usine cascade;
