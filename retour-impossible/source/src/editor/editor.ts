import { LevelData, T } from '../engine/types';
import { cellToken, parseLevel, parseToken, splitRow } from '../engine/parse';
import { solveAsync } from '../solver/client';
import { save, store, flush } from '../save/save';
import { clean, share } from '../services/share';
import { t } from '../i18n';
import { IC } from '../ui/icons';
import { button, el, esc, modal, say } from '../ui/dom';
import { CHAN, TELE } from '../render/themes';
import { play, wake } from '../audio/audio';
import { earn } from '../progress';
import type { App } from '../ui/app';

/** Pinceaux : clé, jeton de départ. Les propriétés (couleur, direction…) se règlent sous la salle. */
const BRUSH: [string, string][] = [['.', '.'], ['#', '#'], ['_', '_'], ['@', '@'], ['E', 'E'], ['+b', '.+b'], ['P', 'Pr'], ['L', 'Lr'], ['D', 'Dr'], ['B', 'Br'], ['W', 'Wr'], ['K', 'K'], ['X', 'X'], ['+m', '.+m'], ['f', 'f'], ['~', '~'], ['>', '>'], ['*', '*'], ['c', 'c>'], ['t', 't1'], ['T', 'Tr6'], ['I', 'I'], ['l', 'l>'], ['R', 'Rr'], ['M', 'M/'], ['+/', '.+/'], ['e', 'e5'], ['%', '%']];
const keyOf = (tok: string) => { if (tok === '@' || tok.endsWith('+@')) return '@'; const p = tok.indexOf('+'); if (p > 0) return tok[p + 1] === '\\' ? '+/' : tok.slice(p); return '^>v<'.includes(tok[0]) ? '>' : 'E.#_~*f%PLDBWKXTIlRMect'.includes(tok[0]) ? tok[0] : '.' };
const SYM = ['●', '▲', '■', '◆'], tap = () => { wake(); play('tap') };
let thumbs: Record<string, string> = {}, thumbW = 0;

export class Editor {
  l!: LevelData; g: string[][] = []; past: string[] = []; future: string[] = []; brush = '.'; tok: Record<string, string> = Object.fromEntries(BRUSH); sel = -1; private root!: HTMLElement; private off: (() => void)[] = [];
  constructor(private app: App, private exit: () => void) { }

  /* ---------- mes salles ---------- */
  list() {
    this.stop(); const s = this.app.borrow('rooms', 'veil'), b = el('div', 'bar'); b.append(button('ic', IC.back, () => { tap(); this.exit() }, t('back')), el('h2', '', t('editor'))); const c = el('div', 'scroll'), two = el('div', 'home two'); two.className = 'duo2'; two.style.cssText = 'display:grid;grid-template-columns:1.4fr 1fr;gap:10px;width:100%;max-width:560px';
    two.append(button('btn go', IC.plus + t('new'), () => { tap(); const l: LevelData = { v: 1, id: 'm-' + Date.now().toString(36), name: '', world: 1 + save.mine.length % 10, rows: ['. . . . .', '. . . . .', '. @ . E .', '. . . . .', '. . . . .'] }; save.mine.unshift(l); flush(); this.open(l.id) }), button('btn sub', IC.json + t('import'), () => { tap(); this.import() })); c.append(two); s.append(b, c);
    for (const l of save.mine) { const r = el('div', 'salle'), n = button('n', `${esc(l.name || t('untitled'))}<small>${l.par ? IC.check + l.par + ' ' + t('moves') : t('unver')}</small>`, () => { tap(); this.open(l.id) }); r.append(n, button('', IC.play, () => { tap(); if (l.par) this.app.start(l, 'mine'); else { this.open(l.id); this.verify() } }, t('play')), button('', IC.copy, () => { tap(); save.mine.splice(save.mine.indexOf(l) + 1, 0, { ...structuredClone(l), id: 'm-' + Date.now().toString(36), name: (l.name || t('untitled')).slice(0, 20) + ' 2' }); store(); this.list() }, t('dup')), button('', IC.link, () => { tap(); this.export(l) }, t('share')), button('', IC.trash, () => { tap(); this.app.ask(t('delQ'), '', t('del'), () => { save.mine = save.mine.filter(x => x !== l); store(); this.list() }) }, t('del'))); c.append(r) }
  }
  private async copy(s: string, f: HTMLTextAreaElement) { try { await navigator.clipboard.writeText(s) } catch { f.select(); try { document.execCommand('copy') } catch { return } } say(t('copied'), 1600) }
  private export(l: LevelData) {
    const js = JSON.stringify({ v: 1, name: l.name, world: l.world, rows: l.rows, par: l.par, two: l.two }, null, 1); let ok = true; try { parseLevel(l) } catch { ok = false }
    modal('', (b, shut) => { const h = el('div', 'tete'); h.append(el('h2', '', 'JSON'), button('ic', IC.close, () => { tap(); shut() }, t('close'))); const f = el('textarea', 'champ'); f.value = js; f.readOnly = true; f.setAttribute('aria-label', 'JSON'); b.append(h, f, button('btn go', IC.copy + t('copy'), () => this.copy(js, f))); if (ok && l.par && location.hostname.endsWith('github.io')) b.append(button('btn sub', IC.link + t('share'), () => this.copy(share.link(l), f))) }, () => { });
  }
  private import() {
    modal('', (b, shut) => { const h = el('div', 'tete'); h.append(el('h2', '', t('import')), button('ic', IC.close, () => { tap(); shut() }, t('close'))); const f = el('textarea', 'champ'); f.placeholder = '{ "rows": [ … ] }'; f.setAttribute('aria-label', 'JSON'); b.append(h, el('p', '', t('importP')), f, button('btn go', t('import'), () => { tap(); try { const h1 = f.value.indexOf('#salle-'), l = h1 >= 0 ? share.read(f.value.slice(h1).trim()) : clean(JSON.parse(f.value)); if (!l) throw 0; l.id = 'm-' + Date.now().toString(36); delete l.par; delete l.two; save.mine.unshift(l); flush(); shut(); this.list() } catch { say(t('badJson')) } })) }, () => { });
  }

  /* ---------- atelier ---------- */
  open(id: string) {
    const l = save.mine.find(x => x.id === id); if (!l) return this.list(); this.stop(); this.l = l; this.g = l.rows.map(splitRow); const s = this.root = this.app.borrow('edit', 'ed');
    const b = el('div', 'bar'); b.append(button('ic', IC.back, () => { tap(); this.list() }, t('back')), button('ic', IC.sliders, () => { tap(); this.sheet() }, t('settings')), el('i'), button('ic u', IC.undo, () => { tap(); this.time(this.past, this.future) }, t('undo')), button('ic r', IC.redo, () => { tap(); this.time(this.future, this.past) }, t('redo')), button('ic', IC.check, () => { tap(); this.verify() }, t('verify')), button('ic on', IC.play, () => { tap(); this.test() }, t('test')));
    const o = el('div', 'outils', '<div class="props"></div><div class="pal"></div>'); s.append(b, o); this.palette(); this.props(); this.app.layout(); this.draw();
    let id0 = -1, done = new Set<number>(); const c = document.body, down = (e: PointerEvent) => { if ((e.target as HTMLElement).closest('button,.outils,.mod,.bar') || id0 !== -1 || document.querySelector('.mod')) return; id0 = e.pointerId; done = new Set(); if (this.brush !== 'hand') this.mark(); hit(e) }, hit = (e: PointerEvent) => { if (e.pointerId !== id0) return; const i = this.app.stage.pick(e.clientX, e.clientY); if (i < 0 || done.has(i)) return; done.add(i); this.paint(i) }, up = (e: PointerEvent) => { if (e.pointerId === id0) id0 = -1 };
    c.addEventListener('pointerdown', down); c.addEventListener('pointermove', hit); c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); this.off = [() => c.removeEventListener('pointerdown', down), () => c.removeEventListener('pointermove', hit), () => c.removeEventListener('pointerup', up), () => c.removeEventListener('pointercancel', up)];
  }
  private stop() { this.off.forEach(f => f()); this.off = [] }
  private json() { return JSON.stringify([this.g, this.l.world]) }
  private mark() { this.past.push(this.json()); if (this.past.length > 100) this.past.shift(); this.future = [] }
  private time(a: string[], b: string[]) { const x = a.pop(); if (!x) return; b.push(this.json()); [this.g, this.l.world] = JSON.parse(x); this.sel = -1; this.commit() }
  private commit() { this.l.rows = this.g.map(r => r.join(' ')); delete this.l.par; delete this.l.two; store(); this.draw(); this.props() }
  private draw() { const L = parseLevel(this.l, true); this.app.stage.load(L, this.l.world, { grid: true }); if (this.sel >= 0) this.app.stage.mark(this.sel); const q = (k: string, on: boolean) => { const b = this.root.querySelector(k) as HTMLButtonElement; if (b) b.disabled = !on }; q('.u', this.past.length > 0); q('.r', this.future.length > 0) }
  private paint(i: number) {
    const w = this.g[0].length, x = i % w, y = i / w | 0, old = this.g[y][x]; if (this.brush === 'hand') { this.sel = i; this.app.stage.clearHint(); this.app.stage.mark(i); this.props(); play('tap'); return }
    const k = this.brush, tok = this.tok[k]; let nw = tok;
    if (k === '@' || k === 'E') { this.g.forEach((r, v) => r.forEach((c, u) => { if (k === '@' ? keyOf(c) === '@' : c === 'E') this.g[v][u] = c.endsWith('+@') ? c.slice(0, -2) : '.' })); }
    if (k === '@' || k[0] === '+') { const o = parseToken(this.g[y][x]), ok = ([T.FLOOR, T.ICE, T.PLATE, T.FRAGILE, T.ONEWAY, T.CONV] as number[]).includes(o.t); const base = ok ? { ...o, o: 0, p: false } : parseToken('.'); if (k === '@') base.p = true; else base.o = parseToken(tok).o; nw = cellToken(base) } else if ('P*f>c'.includes(k)) { const o = parseToken(old), n = parseToken(tok); n.o = o.o; n.p = o.p; nw = cellToken(n) }
    if (nw === old) nw = '.'; this.g[y][x] = nw; play('use'); this.commit();
  }

  private palette() {
    if (thumbW !== this.l.world) { thumbs = this.app.stage.thumbs(BRUSH.map(b => b[1]), this.l.world); thumbW = this.l.world }
    const p = this.root.querySelector('.pal')!; p.replaceChildren(); const add = (k: string, h: string) => { const b = button(k === this.brush ? 'on' : '', h, () => { this.brush = k; this.sel = -1; this.app.stage.clearHint(); play('tap'); p.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); this.props() }, t('p.' + k)); p.append(b) };
    add('hand', IC.hand); BRUSH.forEach(([k, d]) => add(k, k === '_' ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 3.5"><rect x="3" y="3" width="18" height="18" rx="3"/></svg>' : `<img src="${thumbs[d]}" alt="">`));
  }
  /** Propriétés du pinceau, ou de la case choisie avec la main. */
  private props() {
    const box = this.root.querySelector('.props')!; box.replaceChildren(); const cell = this.brush === 'hand', w = this.g[0].length; if (cell && this.sel < 0) { box.append(el('b', '', t('p.hand'))); return }
    const tok = cell ? this.g[this.sel / w | 0][this.sel % w] : this.tok[this.brush], c = parseToken(tok), k = cell ? keyOf(tok) : this.brush; box.append(el('b', '', t('p.' + k))); const set = (f: () => void) => () => { play('tap'); f(); const n = cellToken(c); if (cell) { this.mark(); this.g[this.sel / w | 0][this.sel % w] = n; this.commit() } else { this.tok[this.brush] = n; this.props() } }, add = (h: string, on: boolean, f: () => void, css = '', lab = '') => { const b = button(on ? 'on' : '', h, set(f), lab); b.style.cssText = css; box.append(b) };
    const num = (a: number, b: number, v: number, f: (n: number) => void) => { add(IC.minus, false, () => f(Math.max(a, v - 1))); box.append(el('b', '', '' + v)); add(IC.plus, false, () => f(Math.min(b, v + 1))) };
    const col = ([T.PLATE, T.LEVER, T.TIMER, T.DOOR, T.BRIDGE, T.RISER, T.RECV] as number[]).includes(c.t); if (col) CHAN.forEach((h, i) => add(SYM[i], c.a === i, () => { c.a = i }, `background:${h};color:#fff`));
    if (c.t === T.CONV) { CHAN.forEach((h, i) => add(SYM[i], c.b === i + 1, () => { c.b = c.b === i + 1 ? 0 : i + 1 }, `background:${h};color:#fff`)) }
    if (([T.ONEWAY, T.CONV, T.LASER] as number[]).includes(c.t)) add(IC.next.replace('<svg', `<svg style="transform:rotate(${c.a * 90 - 90}deg)"`), false, () => { c.a = (c.a + 1) & 3 });
    if (([T.DOOR, T.BRIDGE, T.RISER, T.LEVER] as number[]).includes(c.t)) add(t('inv'), c.b === 1, () => { c.b ^= 1 }, 'padding:0 11px;width:auto'); if (c.t === T.TIMER) num(2, 14, c.b, n => { c.b = n }); if (c.t === T.ECHO) num(2, 12, c.a, n => { c.a = n });
    if (c.t === T.TELE) TELE.forEach((h, i) => add('' + (i + 1), c.a === i + 1, () => { c.a = i + 1 }, `background:${h};color:#111`)); if (c.t === T.PIVOT) add(c.a ? '\\' : '/', false, () => { c.a ^= 1 }); if (c.o >= 3) add(c.o === 3 ? '/' : '\\', false, () => { c.o = 7 - c.o });
  }
  private sheet() {
    modal('', (b, shut) => {
      const h = el('div', 'tete'); h.append(el('h2', '', t('settings')), button('ic', IC.close, () => { tap(); shut() }, t('close'))); const n = el('input', 'champ'); n.value = this.l.name ?? ''; n.maxLength = 24; n.placeholder = t('name'); n.setAttribute('aria-label', t('name')); n.oninput = () => { this.l.name = n.value; store() }; b.append(h, n);
      const pm = (lab: string, get: () => number, f: (d: number) => void) => { const r = el('div', 'lig', `<span>${t(lab)}</span>`), p = el('div', 'pm'), v = el('b', '', '' + get()), go = (d: number) => () => { tap(); f(d); v.textContent = '' + get() }; p.append(button('', IC.minus, go(-1), '−'), v, button('', IC.plus, go(1), '+')); r.append(p); b.append(r) };
      const size = (f: () => void) => { this.mark(); f(); this.sel = -1; this.commit(); this.app.layout() };
      pm('width', () => this.g[0].length, d => { const w = this.g[0].length + d; if (w < 3 || w > 10) return; size(() => this.g.forEach(r => d > 0 ? r.push('.') : r.pop())) }); pm('height', () => this.g.length, d => { const y = this.g.length + d; if (y < 3 || y > 12) return; size(() => { if (d > 0) this.g.push(this.g[0].map(() => '.')); else this.g.pop() }) });
      if (this.l.par) pm('two', () => this.l.two!, d => { this.l.two = Math.max(this.l.par!, Math.min(999, this.l.two! + d)); store() });
      b.append(el('span', '', t('mood'))); const a = el('div', 'amb'); for (let w = 1; w <= 10; w++) a.append(button(w === this.l.world ? 'on' : '', `<img src="${import.meta.env.BASE_URL}mondes/${w}.webp" alt="">`, () => { tap(); this.l.world = w; store(); a.querySelectorAll('button').forEach((x, i) => x.classList.toggle('on', i + 1 === w)); this.draw(); this.palette() }, t('w' + w))); b.append(a);
    }, () => { });
  }
  private bad(): string | null { try { parseLevel(this.l); return null } catch (e) { const m = (e as Error).message; return t('e.' + m) } }
  private test() { const e = this.bad(); if (e) return say(e); const id = this.l.id; this.stop(); this.app.start(this.l, 'mine', [], () => this.open(id)) }
  async verify() {
    const e = this.bad(); if (e) return say(e); const l = this.l, rows = l.rows.join(); let live = true; const wait = modal('', b => b.append(el('h2', '', t('verify')), el('p', '', t('checking'))), () => { live = false }), a = await solveAsync(l.rows, undefined, 250000).catch(() => null); wait(); if (!live || rows !== l.rows.join()) return; if (!a) return say(t('maybe'));
    if (a.verdict === 'solved') { l.par = a.moves.length; l.two ??= Math.ceil(l.par * 1.35) + 1; const has = a.acts.length > 3; if (has) save.stats.made++; earn(); flush() }
    modal('', (b, shut) => {
      const V = a.verdict === 'solved' ? ['ok', ''] : a.verdict === 'impossible' ? ['ko', 'koP'] : ['maybe', 'maybeP']; b.append(el('h2', '', t(V[0]))); if (a.verdict === 'solved') b.append(el('p', '', `${t('okP')} <b>${a.moves.length}</b> ${t('moves')}`), el('div', 'lig', `<span>${t('diff')}</span><span class="count">${IC.gem.repeat(a.report!.difficulty)}</span>`)); else b.append(el('p', '', t(V[1])));
      if (a.verdict === 'solved') b.append(button('btn sub', IC.play + t('seeSol'), () => { tap(); shut(); this.stop(); this.app.showSolution(l, a.moves, () => this.open(l.id)) })); b.append(button('btn go', t('close'), () => { tap(); shut() }));
    }, () => { });
  }
}
