// ÉCHO — fonctions en ligne (Supabase). La clé ci-dessous est la clé publique : tous les droits passent par les fonctions du serveur.
const URL_ = 'https://wnslwzysltikdmxxqmop.supabase.co', CLE = 'sb_publishable_b_wloQIHDCDBTA2A9OcyAQ_OUZ92kP6';
async function appel(chemin, corps) {
  const c = new AbortController(), m = setTimeout(() => c.abort(), 12000);
  try { const r = await fetch(URL_ + chemin, { method: 'POST', signal: c.signal, headers: { apikey: CLE, ...(CLE.startsWith('ey') && { Authorization: 'Bearer ' + CLE }), 'Content-Type': 'application/json' }, body: JSON.stringify(corps) }); if (!r.ok) return { erreur: 'reseau' }; return await r.json() } catch { return { erreur: 'reseau' } } finally { clearTimeout(m) }
}
export const rpc = (n, p = {}) => appel('/rest/v1/rpc/echo_' + n, p);
/** Passe par la fonction « echo-jeu », qui rejoue la partie avec le moteur du jeu avant d'accepter quoi que ce soit. */
export const juge = p => appel('/functions/v1/echo-jeu', p);
