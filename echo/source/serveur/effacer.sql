-- Enlève tout ce qu'ÉCHO a créé en ligne (comptes, scores, salles). Irréversible.
drop function if exists public.echo_creer(text), public.echo_sync(text, jsonb), public.echo_supprimer(text), public.echo_classement(text, int, text), public.echo_niveaux(text, text), public.echo_niveau(bigint, text), public.echo_avis(text, bigint, text, boolean), public.echo_retirer(text, bigint), public.echo_note_jour(text, int, int, int, int), public.echo_publie(text, int, int, jsonb), public.echo_reussi(text, bigint);
drop schema if exists echo cascade;
