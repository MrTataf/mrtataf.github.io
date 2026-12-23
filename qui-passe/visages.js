'use strict';
/* Petits visages dessinés : pour ceux qui ne veulent pas mettre de photo */
const VISAGES = [
  { f: '#BFD8EE', p: '#F2C9A5', c: '#5A3420', s: 'carre', h: '#2B5FA8' }, { f: '#F3D3C6', p: '#EDB98C', c: '#2B1D16', s: 'court', b: 1, h: '#A83E24' },
  { f: '#CFE6DA', p: '#8A5637', c: '#1D1412', s: 'boucle', h: '#1B7354' }, { f: '#E2D3EE', p: '#C98B5E', c: '#20140F', s: 'court', l: 1, h: '#7A4A9E' },
  { f: '#F7E3AE', p: '#F6D3B3', c: '#C9772E', s: 'long', h: '#865600' }, { f: '#F5CFDE', p: '#D9A074', c: '#3A2318', s: 'chignon', h: '#AD2F67' },
  { f: '#C8E4EA', p: '#F2C9A5', c: '#D9B25B', s: 'court', h: '#0F6F82' }, { f: '#D6DEE4', p: '#6B4029', c: '#15100E', s: 'ras', b: 1, h: '#4B5A68' },
  { f: '#F7E3AE', p: '#E9BE98', c: '#3A2318', s: 'voile', h: '#1B7354' }, { f: '#BFD8EE', p: '#EDB98C', c: '#7B4B2A', s: 'long', l: 1, h: '#A83E24' },
  { f: '#F5CFDE', p: '#F4CFB0', c: '#E9ECEF', s: 'chignon', l: 1, r: 1, h: '#7A4A9E' }, { f: '#C8E4EA', p: '#F0C7A6', c: '#E3E7EA', s: 'couronne', l: 1, r: 1, m: 1, h: '#2B5FA8' },
  { f: '#CFE6DA', p: '#7C4B30', c: '#D8DCDF', s: 'boucle', r: 1, h: '#AD2F67' }, { f: '#F3D3C6', p: '#F3CDAE', c: '#CFD5DA', s: 'carre', r: 1, h: '#0F6F82' },
];
const CHEV = { // [derrière, devant]
  court: c => ['', `<path fill="${c}" d="M27 47c-3-19 8-29 23-29s26 10 23 29c-3-8-6-11-9-14-9 3-20 3-27-1-4 4-7 8-10 15z"/>`],
  ras: c => ['', `<path fill="${c}" d="M29 43c0-16 9-23 21-23s21 7 21 23c-4-9-10-12-21-12s-17 3-21 12z"/>`],
  carre: c => [`<path fill="${c}" d="M24 70c-3-32 2-53 26-53s29 21 26 53z"/>`, `<path fill="${c}" d="M29 47c0-16 7-25 21-25s21 9 21 25c-7-2-13-7-17-14-5 8-14 13-25 14z"/>`],
  long: c => [`<path fill="${c}" d="M22 92c0-40-3-75 28-75s28 35 28 75z"/>`, `<path fill="${c}" d="M29 48c0-17 7-26 21-26s21 9 21 26c-9-3-17-9-21-17-4 8-12 14-21 17z"/>`],
  chignon: c => [`<circle fill="${c}" cx="50" cy="15" r="11"/>`, `<path fill="${c}" d="M28 47c-2-18 7-27 22-27s24 9 22 27c-5-9-12-14-22-14s-17 5-22 14z"/>`],
  boucle: c => [`<g fill="${c}"><circle cx="29" cy="42" r="12"/><circle cx="71" cy="42" r="12"/><circle cx="34" cy="28" r="13"/><circle cx="66" cy="28" r="13"/><circle cx="50" cy="22" r="14"/></g>`, `<g fill="${c}"><circle cx="37" cy="31" r="8"/><circle cx="50" cy="28" r="9"/><circle cx="63" cy="31" r="8"/></g>`],
  couronne: c => ['', `<path fill="${c}" d="M28 53c-5-9-3-19 4-23 1 7 0 15-4 23zM72 53c5-9 3-19-4-23-1 7 0 15 4 23z"/>`],
  voile: () => ['<path fill="#2F6F63" d="M20 96c0-50 2-80 30-80s30 30 30 80z"/>', '<path fill="none" stroke="#2F6F63" stroke-width="8" d="M50 25c-15 0-20 11-20 24 0 15 9 26 20 26s20-11 20-26c0-13-5-24-20-24z"/>'],
};
function visage(v) {
  const [a, d] = CHEV[v.s](v.c), n = '#2A211D', ombre = '#00000022';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="360" height="360"><path fill="${v.f}" d="M0 0h100v100H0z"/>${a}<path fill="${v.h}" d="M12 104c2-19 17-25 38-25s36 6 38 25z"/><path fill="${v.p}" d="M42 66h16v14c-3 5-13 5-16 0z"/><path fill="${ombre}" d="M42 73c5 3 11 3 16 0v3c-5 3-11 3-16 0z"/>${v.s === 'voile' ? '' : `<circle fill="${v.p}" cx="28" cy="51" r="5"/><circle fill="${v.p}" cx="72" cy="51" r="5"/>`}<path fill="${v.p}" d="M29 45c0-15 9-22 21-22s21 7 21 22c0 18-9 30-21 30S29 63 29 45z"/>${v.b ? `<path fill="${v.c}" d="M29 50c3 5 6 8 10 8 6-3 16-3 22 0 4 0 7-3 10-8 0 17-9 27-21 27S29 67 29 50z"/>` : ''}${d}<g fill="${n}"><circle cx="41" cy="48" r="2.6"/><circle cx="59" cy="48" r="2.6"/></g><g fill="none" stroke="${v.c === '#E9ECEF' || v.r ? '#A9AFB4' : v.c}" stroke-width="2" stroke-linecap="round"><path d="M37 41c2-2 5-2 7-1M63 41c-2-2-5-2-7-1"/></g>${v.r ? `<g fill="none" stroke="${ombre}" stroke-width="1.5" stroke-linecap="round"><path d="M33 53l-2 2M67 53l2 2M36 60c-1 2-1 4 0 6M64 60c1 2 1 4 0 6"/></g>` : ''}<path fill="none" stroke="${ombre}" stroke-width="2.200" stroke-linecap="round" d="M50 50c2 3 2 5-1 6"/>${v.b ? '<path fill="#fff" d="M43 62c4 5 10 5 14 0z"/>' : `<path fill="none" stroke="${n}" stroke-width="2.200" stroke-linecap="round" d="M42 62c4 5 12 5 16 0"/>`}${v.m ? `<path fill="${v.c}" d="M39 61c2-5 8-5 11-2 3-3 9-3 11 2-4 1-8 1-11-1-3 2-7 2-11 1z"/>` : ''}${v.s === 'voile' ? '' : '<g fill="#E0796A" opacity=".3"><circle cx="35" cy="57" r="4"/><circle cx="65" cy="57" r="4"/></g>'}${v.l ? '<g fill="#ffffff33" stroke="#2A211D" stroke-width="1.800"><circle cx="41" cy="48" r="7.500"/><circle cx="59" cy="48" r="7.500"/><path fill="none" d="M48.500 47c1-1 2-1 3 0"/></g>' : ''}</svg>`;
}
const visageUrl = i => 'data:image/svg+xml,' + encodeURIComponent(visage(VISAGES[i]));
const visageJpeg = i => new Promise((ok, ko) => { const m = new Image(); m.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 360; c.getContext('2d').drawImage(m, 0, 0, 360, 360); ok(c.toDataURL('image/jpeg', .85)); }; m.onerror = () => ko(Error('photo')); m.src = visageUrl(i); });
