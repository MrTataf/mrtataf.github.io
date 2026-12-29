// Arbitre d'ÉCHO : rejoue chaque partie avec le vrai moteur avant d'enregistrer un score ou de publier une salle.
import { verifie, decode, compiler } from '../../src/moteur.js'; import { salleDuJour, jourActuel } from '../../src/jours.js'; import { saine } from '../../src/saine.js';
const U = Deno.env.get('SUPABASE_URL'), S = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'), H = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Content-Type': 'application/json' };
const rep = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: H });
const sql = async (n, p) => { const r = await fetch(`${U}/rest/v1/rpc/echo_${n}`, { method: 'POST', headers: { apikey: S, Authorization: 'Bearer ' + S, 'Content-Type': 'application/json' }, body: JSON.stringify(p) }); if (!r.ok) throw Error(await r.text()); return r.json() };
Deno.serve(async q => {
  if (q.method === 'OPTIONS') return new Response('ok', { headers: H }); if (q.method !== 'POST') return rep({ erreur: 'methode' }, 405);
  try {
    const x = await q.text(); if (x.length > 12000) return rep({ erreur: 'taille' }); const p = JSON.parse(x), code = String(p.code || '').slice(0, 20), b = String(p.boucles || ''); if (b.length > 2500 || !/^[0-4x.|0-9]+$/.test(b)) return rep({ erreur: 'partie' }); const bs = decode(b); if (bs.length > 6 || bs.some(r => r.length > 200)) return rep({ erreur: 'partie' });
    if (p.a === 'jour') { const j = jourActuel(); if (p.jour !== j && !(p.jour === j - 1 && jourActuel(Date.now() - 72e5) === j - 1)) return rep({ erreur: 'jour' }); const v = verifie(salleDuJour(p.jour).L, bs); if (!v.ok) return rep({ erreur: 'partie' }); const t = Math.max(Math.ceil(v.pas * .2), Math.min(86400, Math.round(+p.temps) || 86400)); return rep(await sql('note_jour', { p_code: code, p_jour: p.jour, p_echos: v.echos, p_actions: v.actions, p_temps: t })) }
    if (p.a === 'publie') { const L = p.niveau, n = p.nom; if (!saine(L) || !Array.isArray(n) || n.length !== 2 || n.some(i => !Number.isInteger(i) || i < 0 || i > 15)) return rep({ erreur: 'niveau' }); compiler({ ...L, id: 'x' }); if (!verifie({ ...L, id: 'x' }, bs).ok) return rep({ erreur: 'partie' }); return rep(await sql('publie', { p_code: code, p_a: n[0], p_b: n[1], p_niveau: L })) }
    if (p.a === 'reussi') { const r = await sql('niveau', { p_id: p.id | 0, p_code: '' }); if (!r || !verifie({ ...r.niveau, id: 'x' }, bs).ok) return rep({ erreur: 'partie' }); return rep(await sql('reussi', { p_code: code, p_id: p.id | 0 })) }
    return rep({ erreur: 'action' });
  } catch (e) { console.error(String(e).slice(0, 300)); return rep({ erreur: 'refus' }) }
});
