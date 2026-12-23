'use strict';
// adresse de contact choisie dans l'administration
fetch('https://wnslwzysltikdmxxqmop.supabase.co/rest/v1/rpc/qp_infos', { method: 'POST', headers: { 'content-type': 'application/json', apikey: 'sb_publishable_b_wloQIHDCDBTA2A9OcyAQ_OUZ92kP6' }, body: '{}' })
  .then(r => r.json()).then(r => { if (r?.contact) { const a = document.getElementById('contact'); a.textContent = r.contact; a.href = 'mailto:' + r.contact; } }).catch(() => { });
