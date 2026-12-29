import * as THREE from 'three';
import { Pattern } from './themes';
import { rng } from '../generator/generator';

/** Dalles dessinées par le code : 4 variantes dans une image 512, en gris, teintées ensuite par sommet. */
export function tileTexture(p: Pattern): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d')!, r = rng(p.length * 77 + p.charCodeAt(0));
  const S = 256, line = (pts: number[][], w: number, col: string) => { g.strokeStyle = col; g.lineWidth = w; g.lineJoin = g.lineCap = 'round'; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke() };
  for (let v = 0; v < 4; v++) {
    g.save(); g.translate((v & 1) * S, (v >> 1) * S); g.beginPath(); g.rect(0, 0, S, S); g.clip();
    g.fillStyle = '#e4e4e4'; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 26; i++) { const x = r() * S, y = r() * S, R = 20 + r() * 80, k = g.createRadialGradient(x, y, 0, x, y, R), d = r() < .5; k.addColorStop(0, d ? 'rgba(90,90,90,.13)' : 'rgba(255,255,255,.2)'); k.addColorStop(1, 'rgba(128,128,128,0)'); g.fillStyle = k; g.fillRect(0, 0, S, S) }
    const crack = (n: number) => { for (let i = 0; i < n; i++) { let x = r() * S, y = r() * S, a = r() * 6.3; const pts = [[x, y]]; for (let k = 0; k < 7; k++) { a += (r() - .5) * 1.4; x += Math.cos(a) * 16; y += Math.sin(a) * 16; pts.push([x, y]) } line(pts, 2.4, 'rgba(50,50,50,.45)'); line(pts.map(q => [q[0] + 1.5, q[1] + 2]), 1.4, 'rgba(255,255,255,.4)') } };
    const speck = (n: number, a: number) => { for (let i = 0; i < n; i++) { g.fillStyle = r() < .6 ? `rgba(40,40,40,${a * r()})` : `rgba(255,255,255,${a * r()})`; g.beginPath(); g.arc(r() * S, r() * S, .8 + r() * 2.4, 0, 7); g.fill() } };
    const groove = (path: () => void, w = 5) => { g.lineWidth = w; g.strokeStyle = 'rgba(45,45,45,.6)'; g.beginPath(); path(); g.stroke(); g.save(); g.translate(1.5, 2.5); g.lineWidth = w * .4; g.strokeStyle = 'rgba(255,255,255,.55)'; g.beginPath(); path(); g.stroke(); g.restore() };
    const m = S / 2;
    if (p === 'stone') { speck(260, .35); crack(v === 0 ? 0 : 2); if (v === 3) groove(() => { g.arc(m, m, 62, .4, 5.6) }) }
    if (p === 'brick') { speck(300, .4); if (v) { groove(() => { g.moveTo(0, m + (v - 2) * 14); g.lineTo(S, m + (v - 2) * 14) }); groove(() => { const x = v === 1 ? 90 : 168; g.moveTo(x, 0); g.lineTo(x, m); g.moveTo(S - x + 20, m); g.lineTo(S - x + 20, S) }) } crack(1) }
    if (p === 'glyph') { speck(200, .3); if (v === 1) groove(() => g.rect(44, 44, 168, 168)); if (v === 2) groove(() => { g.moveTo(60, 60); g.lineTo(196, 60); g.lineTo(196, 196); g.lineTo(96, 196); g.lineTo(96, 104); g.lineTo(152, 104); g.lineTo(152, 152) }); if (v === 3) { groove(() => { g.moveTo(m, 44); g.lineTo(212, m); g.lineTo(m, 212); g.lineTo(44, m); g.closePath() }) } crack(1) }
    if (p === 'ice') { for (let i = 0; i < 9; i++) { const x = r() * S, y = r() * S; line([[x, y], [x + 40 + r() * 60, y - 30 - r() * 60]], 1 + r() * 5, 'rgba(255,255,255,.5)') } crack(1); speck(60, .3) }
    if (p === 'metal') { if (v & 1) for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.save(); g.translate(16 + x * 32, 16 + y * 32); g.rotate((x + y) & 1 ? .8 : -.8); g.fillStyle = 'rgba(60,60,60,.5)'; g.fillRect(-9, -2, 20, 7); g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(-10, -3, 20, 5); g.restore() } else { groove(() => g.rect(26, 26, 204, 204), 4); for (const [x, y] of [[26, 26], [230, 26], [26, 230], [230, 230]]) { g.fillStyle = '#777'; g.beginPath(); g.arc(x, y + 2, 9, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill() } } for (let i = 0; i < 30; i++) { const x = r() * S, y = r() * S; line([[x, y], [x + r() * 50 - 25, y + r() * 14]], 1, 'rgba(60,60,60,.3)') } speck(120, .3) }
    if (p === 'circuit') { for (let i = 0; i < 4; i++) { let x = 24 + r() * 200 & ~15, y = 24 + r() * 200 & ~15; const pts = [[x, y]]; for (let k = 0; k < 4; k++) { if (k & 1) x += (r() < .5 ? -1 : 1) * 48; else y += (r() < .5 ? -1 : 1) * 48; pts.push([x, y]) } line(pts, 5, 'rgba(255,255,255,.95)'); g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill() } groove(() => g.rect(10, 10, 236, 236), 3) }
    if (p === 'marble') { for (let i = 0; i < 5; i++) { let x = r() * S, y = 0; const pts = [[x, y]]; while (y < S) { x += (r() - .45) * 50; y += 22; pts.push([x, y]) } line(pts, 1 + r() * 5, 'rgba(120,115,130,.28)') } if (v === 2) groove(() => { g.moveTo(m, 40); g.lineTo(216, m); g.lineTo(m, 216); g.lineTo(40, m); g.closePath() }, 3) }
    if (p === 'split') { speck(90, .2); if (v === 1) { g.fillStyle = 'rgba(60,60,60,.55)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(S, S); g.lineTo(0, S); g.fill() } if (v === 2) groove(() => g.arc(m, m, 70, 0, 7), 4) }
    if (p === 'mist') { speck(80, .25); for (let i = 1; i <= v; i++) groove(() => g.arc(m, m, 30 * i, .3 * i, 5.9), 3) }
    if (p === 'inlay') { speck(200, .35); crack(1); if (v & 1) { g.lineWidth = 7; g.strokeStyle = '#fff'; g.strokeRect(38, 38, 180, 180); g.lineWidth = 3; g.strokeRect(56, 56, 144, 144) } }
    // arêtes usées
    const e = g.createLinearGradient(0, 0, 0, S); e.addColorStop(0, 'rgba(255,255,255,.35)'); e.addColorStop(.08, 'rgba(255,255,255,0)'); e.addColorStop(.92, 'rgba(0,0,0,0)'); e.addColorStop(1, 'rgba(0,0,0,.25)'); g.fillStyle = e; g.fillRect(0, 0, S, S);
    g.restore();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

const memo: Record<string, THREE.Texture> = {};
/** Petites images : halos, symboles, chevrons, chiffres. */
export function sprite(name: string, size: number, draw: (g: CanvasRenderingContext2D, s: number) => void): THREE.Texture {
  if (memo[name]) return memo[name];
  const c = document.createElement('canvas'); c.width = c.height = size; draw(c.getContext('2d')!, size);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return memo[name] = t;
}
export const glowTex = () => sprite('glow', 128, (g, s) => { const k = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2); k.addColorStop(0, 'rgba(255,255,255,1)'); k.addColorStop(.25, 'rgba(255,255,255,.5)'); k.addColorStop(.6, 'rgba(255,255,255,.12)'); k.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = k; g.fillRect(0, 0, s, s) });
export const shaftTex = () => sprite('shaft', 128, (g, s) => { const k = g.createLinearGradient(0, 0, 0, s); k.addColorStop(0, 'rgba(255,255,255,0)'); k.addColorStop(1, 'rgba(255,255,255,.85)'); g.fillStyle = k; g.fillRect(0, 0, s, s) });
export const beltTex = () => { const t = sprite('belt', 128, (g, s) => { g.fillStyle = '#3a3a40'; g.fillRect(0, 0, s, s); for (let i = 0; i < 8; i++) { g.fillStyle = i & 1 ? '#33333a' : '#45454d'; g.fillRect(0, i * 16, s, 14) } g.strokeStyle = '#fff'; g.lineWidth = 15; g.lineJoin = 'miter'; g.beginPath(); g.moveTo(26, 84); g.lineTo(64, 46); g.lineTo(102, 84); g.stroke() }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t };
export const numTex = (n: number) => sprite('n' + n, 128, (g, s) => { g.font = '700 92px Philosopher, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 16; g.strokeStyle = 'rgba(10,12,18,.85)'; g.strokeText('' + n, s / 2, s / 2 + 4); g.fillStyle = '#fff'; g.fillText('' + n, s / 2, s / 2 + 4) });
