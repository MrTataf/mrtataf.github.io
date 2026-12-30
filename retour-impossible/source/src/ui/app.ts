import '../ui/styles.css';
import { Ev, Level, LevelData, MODE, S, State, T } from '../engine/types';
import { parseLevel } from '../engine/parse';
import { step } from '../engine/rules';
import { Stage } from '../render/stage';
import { LOOKS } from '../render/hero';
import { Answer, dailyAsync, solveAsync, warm } from '../solver/client';
import { DEMO, LEVELS, SECRETS } from '../data/levels';
import { flush, save, store, wipe } from '../save/save';
import { LANGS, setLang, t } from '../i18n';
import * as audio from '../audio/audio';
import { buzz, listen } from '../input/input';
import { IC, LOGO } from './icons';
import { hook, button, el, esc, modal, say, ui } from './dom';
import { OLD, migrate, TROPHIES, WORLDS, allStars, day, earn, inWorld, levelOpen, lookOpen, nextLevel, percent, starsIn, won, worldOpen } from '../progress';
import { share } from '../services/share';
import { Editor } from '../editor/editor';

export const VERSION = '1.3';
type Kind = 'camp' | 'daily' | 'mine' | 'shared';
const tap = () => { audio.wake(); audio.play('tap') };

export class App {
  stage: Stage; scr = 'home'; L!: Level; data!: LevelData; hist: State[] = []; moves: number[] = []; queue = -1; kind: Kind = 'camp'; private undone = 0; private hintAt = -1; private hintFrom = 0; private before: number[] = []; private hintN = 0; private hintA: Answer | null = null; private over = false; private demo: { L: Level; m: number[]; i: number; s: State; w: number } | null = null; private demoT = 0; private resetHome = false; private el!: HTMLElement; private afterEdit: (() => void) | null = null; private sol: number[] | null = null; private clock = 0; private skip = 0; private token = 0;
  constructor(canvas: HTMLCanvasElement) {
    migrate(); hook.modal = () => this.arm();    setLang(save.set.lang); audio.volumes(save.set.music, save.set.sfx); this.stage = new Stage(canvas, LOOKS.find(l => l.id === save.look)); this.stage.onSound = (s, a) => { if (this.scr === 'home' && s !== 'win') return; audio.play(s, a) }; this.stage.calm = save.set.calm;
    listen(document.body, d => this.go(d), { undo: () => this.undo(), reset: () => this.restart(), back: () => this.pause() }, () => this.scr === 'play' && !document.querySelector('.mod') && !this.sol);
    setTimeout(warm, 1500);
    // le téléphone peut reprendre la carte graphique à une appli en veille : on reconstruit la salle au retour
    canvas.addEventListener('webglcontextrestored', () => this.stage.revive());
    // bouton Retour d'Android : ferme le panneau, met en pause ou revient d'un écran, et ne quitte que depuis l'accueil
    history.replaceState({ i: 0 }, ''); addEventListener('popstate', () => { this.armed = false; if (this.goBack()) this.arm() });
    addEventListener('resize', () => { this.insets(); this.stage.resize() }); let last = performance.now(); const loop = (n: number) => { requestAnimationFrame(loop); if (document.hidden) { last = n; return } if (n - last < 10) return; /* écrans 120 Hz : 60 images suffisent, la batterie dit merci */ const dt = (n - last) / 1000; last = n; this.tick(Math.min(dt, .1)) }; requestAnimationFrame(loop);
    const shared = share.read(location.hash); if (shared) { history.replaceState(null, '', location.pathname + location.search); this.home(); this.start(shared, 'shared') } else this.home();
  }
  private tick(dt: number) {
    // sous un écran opaque, la scène tourne au ralenti pour économiser la batterie
    if ((this.scr === 'worlds' || this.scr === 'rooms') && (this.skip = (this.skip + 1) % 4)) return; this.stage.tick(dt); if (this.scr === 'play' && !this.over) { this.clock += dt; if (this.clock > 5) { save.stats.time += this.clock; this.clock = 0; store() } }
    if (this.scr === 'play' && this.queue >= 0 && !this.stage.busy) { const d = this.queue; this.queue = -1; this.move(d) }
    if (this.scr === 'play' && this.sol && !this.stage.busy) { this.demoT -= dt; if (this.demoT < 0) { this.demoT = .32; const d = this.sol.shift(); if (d === undefined) this.sol = null; else this.move(d) } }
    if (this.scr === 'home' && this.demo) { this.demoT -= dt; if (this.demoT < 0) { const D = this.demo; if (D.i >= D.m.length) { this.showDemo(true); return } const ev: Ev[] = [], n = step(D.L, D.s, D.m[D.i++], ev); if (n) { D.s = n; this.demoT = this.stage.play(ev, n) + .42 + (D.i >= D.m.length ? 2.2 : 0) } } }
  }
  private armed = false;
  private arm() { if (!this.armed) { this.armed = true; history.pushState({ i: 1 }, '') } }
  /** Un pas en arrière dans l'interface. Faux s'il n'y a plus rien à fermer. */
  private goBack(): boolean {
    const m = [...document.querySelectorAll<HTMLElement>('.mod')].pop(); if (m && !m.classList.contains('vic')) { (m.querySelector<HTMLElement>('.tete .ic') ?? m).click(); return this.scr !== 'home' } if (m || this.scr === 'home') { if (!m) return false; m.querySelector<HTMLElement>('.ic')?.click(); return true }
    if (this.scr === 'play' && !this.over) { if (this.afterEdit) this.afterEdit(); else this.pause(); return true } const b = document.querySelector<HTMLElement>('.bar .ic, .persos .nav:last-child .ic'); if (b) b.click(); else this.home(); return (this.scr as string) !== 'home';
  }
  private screen(name: string, cls: string) { if (name !== 'home') this.arm(); ui().replaceChildren(); this.scr = name; this.queue = -1; this.el = el('div', 'scr ' + cls); ui().append(this.el); return this.el }
  private insets() { const q = (s: string) => document.querySelector(s)?.getBoundingClientRect(), land = innerWidth > innerHeight && innerHeight <= 560; if (this.scr === 'home') this.stage.inset = land ? { top: (q('.logo')?.bottom ?? 120) + 4, bottom: 26, right: innerWidth - (q('.home .m')?.left ?? innerWidth * .6) + 10 } : { top: (q('.logo')?.bottom ?? 160) + 8, bottom: innerHeight - (q('.home .m')?.top ?? innerHeight - 300) + 8 }; else if (this.scr === 'play') this.stage.inset = { top: (q('.haut')?.bottom ?? 100) + 6, bottom: land ? 12 : innerHeight - (q('.bas')?.top ?? innerHeight - 90) + 10 }; else if (this.scr === 'looks') this.stage.inset = { top: 30, bottom: innerHeight * .34 }; else if (this.scr === 'edit') this.stage.inset = { top: (q('.bar')?.bottom ?? 70) + 6, bottom: innerHeight - (q('.outils')?.top ?? innerHeight - 200) + 8 }; this.stage.frame() }

  /* ---------- accueil ---------- */
  home() {
    if (this.resetHome) { flush(); location.reload(); return } const s = this.screen('home', 'home'), started = save.stats.wins > 0 || !!save.cur, m = el('div', 'm'); s.innerHTML = LOGO; this.token++;
    if (started) m.append(button('btn go', IC.play + t('cont'), () => { tap(); this.resume() })); else m.append(button('btn go', IC.play + t('play'), () => { tap(); this.start(LEVELS[0], 'camp') }));
    const two = el('div', 'two'); two.append(button('btn sub', started ? t('play') : t('worlds'), () => { tap(); this.worlds() }), button('btn sub', IC.sun + t('daily'), () => { tap(); this.daily() })); m.append(two);
    const r = el('div', 'row'); r.append(button('ic', IC.cup, () => { tap(); this.trophies() }, t('trophies')), button('ic', IC.hero, () => { tap(); this.looks() }, t('looks')), button('ic', IC.edit, () => { tap(); this.editor() }, t('editor')), button('ic', IC.gear, () => { tap(); this.settings() }, t('settings'))); m.append(r);
    const f = el('div', 'foot', `<span>MrTataf</span><span>V${VERSION}</span>`); f.append(button('', t('others'), () => { tap(); this.others() })); m.append(f); s.append(m); audio.setWorld(nextLevel().world); this.showDemo(false); this.insets();
  }
  private showDemo(again: boolean) { const w = nextLevel().world, d = DEMO[(w - 1) % DEMO.length], L = parseLevel(d); this.demo = { L, m: d.moves, i: 0, s: L.init, w }; this.demoT = again ? 1.5 : 1.8; this.stage.load(L, w, { intro: true }) }
  resume() { const c = save.cur; if (c) { const l = this.find(c.id); if (l) return this.start(l.data, l.kind, c.moves) } this.start(nextLevel(), 'camp') }
  private find(id: string): { data: LevelData; kind: Kind } | null { const l = [...LEVELS, ...SECRETS].find(x => x.id === id); if (l) return { data: l, kind: 'camp' }; if (save.daily.cache && 'j-' + save.daily.cache.key === id && save.daily.cache.key === day()) return { data: save.daily.cache.level, kind: 'daily' }; const m = save.mine.find(x => x.id === id); return m ? { data: m, kind: 'mine' } : null }

  worlds(focus = nextLevel().world) {
    const s = this.screen('worlds', 'veil'), b = el('div', 'bar'); b.append(button('ic', IC.back, () => { tap(); this.home() }, t('back')), el('h2', '', t('worlds')), el('div', 'count', IC.star + allStars())); const sc = el('div', 'scroll'), nl = nextLevel(); s.append(b, sc); this.demo = null;
    for (let w = 1; w <= WORLDS; w++) {
      const open = worldOpen(w), L = inWorld(w), c = el('section', 'monde' + (open ? '' : ' off'), `<img src="${import.meta.env.BASE_URL}mondes/${w}.webp" alt="" ${w > 3 ? 'loading="lazy"' : ''}><div class="g"></div><header><h3>${t('w' + w)}</h3><div class="count">${IC.star}${starsIn(w)}/${L.length * 3}</div></header>`), p = el('div', 'pas');
      if (open) for (const l of [...L, ...SECRETS.filter(x => x.world === w && save.runes.includes(x.id))]) { const sec = l.id[0] === 's', n = save.stars[l.id] ?? 0, k = button((sec ? 'sec ' : '') + (l === nl && !won(l.id) ? 'new' : ''), `<span>${sec ? '◆' : LEVELS.indexOf(l) + 1}</span><span class="et">${[1, 2, 3].map(i => IC.star.replace('<svg', `<svg class="${i <= n ? 'y' : ''}"`)).join('')}</span>`, () => { tap(); this.start(l, 'camp') }, `${this.title(l)}, ${n}/3`); k.disabled = !levelOpen(l.id); p.append(k) } else c.append(el('div', 'clos', IC.lock)); c.append(p); sc.append(c); if (w === focus) requestAnimationFrame(() => c.scrollIntoView({ block: 'center' }));
    }
  }
  title(l: LevelData) { return l.name || (l.id[0] === 'j' ? t('daily') : l.id ? t('n.' + l.id) : t('untitled')) }

  /* ---------- partie ---------- */
  start(d: LevelData, kind: Kind, replay: number[] = [], back: (() => void) | null = null) {
    this.data = d; this.kind = kind; this.L = parseLevel(d); this.hist = [this.L.init]; this.moves = []; this.undone = 0; this.over = false; this.sol = null; this.hintN = 0; this.hintAt = -1; this.hintA = null; this.demo = null; this.before = []; this.afterEdit = back; this.token++;
    for (const m of replay) { const n = step(this.L, this.cur, m); if (!n || n[S.WON]) break; this.hist.push(n); this.moves.push(m) }
    const s = this.screen('play', 'hud'), h = el('div', 'haut'), q = this.L.t.includes(T.ECHO) || this.L.t.includes(T.KEY);
    h.append(button('ic', IC.pause, () => { tap(); this.pause() }, t('pause')), el('div', 'tit', `<h2>${esc((kind === 'camp' && d.id[0] !== 's' ? LEVELS.indexOf(d) + 1 + ' · ' : '') + this.title(d))}</h2><div class="obj"></div>${q ? '<div class="sup"></div>' : ''}`), el('div', 'nb', '0'));
    const b = el('div', 'bas'), un = button('ic big', IC.undo, () => { }, t('undo')); let rep = 0; const stop = () => { clearInterval(rep); clearTimeout(rep) }; un.addEventListener('pointerdown', e => { e.stopPropagation(); this.undo(); stop(); rep = window.setTimeout(() => { rep = window.setInterval(() => this.undo(), 110) }, 380) }); for (const k of ['pointerup', 'pointercancel', 'blur']) addEventListener(k, stop, { capture: true }); un.addEventListener('pointerleave', stop); un.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') this.undo() });
    b.append(button('ic', IC.reset, () => { tap(); this.restart() }, t('restart')), un, button('ic', IC.hint, () => { tap(); this.hint() }, t('hint'))); s.append(h, el('div', 'mid')); if (save.set.pad) { const p = el('div', 'pad'); ([['left:58px;top:0', 0], ['right:0;top:58px', 1], ['left:58px;bottom:0', 2], ['left:0;top:58px', 3]] as [string, number][]).forEach(([c, k]) => { const x = button('', IC.next, () => { }, ['↑', '→', '↓', '←'][k]); x.style.cssText = c; (x.firstChild as HTMLElement).style.transform = `rotate(${k * 90 - 90}deg)`; x.addEventListener('pointerdown', e => { e.stopPropagation(); this.go(k) }); p.append(x) }); const w = el('div', 'bas0'); w.append(p, b); w.style.cssText = 'width:100%;display:grid;justify-items:center'; s.append(w) } else s.append(b);
    if (kind === 'camp') { save.last = d.id } this.keep(); audio.setWorld(d.world); this.insets(); if (save.set.pad && innerWidth < innerHeight) { this.stage.inset.bottom += 180; this.stage.frame() } this.stage.load(this.L, d.world, { intro: true, state: this.cur }); this.stats(); if (d === LEVELS[0] && !won(d.id) && !replay.length && matchMedia('(pointer:coarse)').matches) { const k = this.token; setTimeout(() => { if (k === this.token && !this.moves.length) s.append(el('i', 'geste')) }, 1500) }
  }
  /** Accès de l'atelier de test. */ levels() { return [...LEVELS, ...SECRETS] }
  get cur() { return this.hist[this.hist.length - 1] }
  private keep() { if (this.kind === 'shared' || this.afterEdit) return; save.cur = this.over ? null : { id: this.data.id, moves: this.moves }; store() }
  private stats() {
    const n = this.moves.length, d = this.data, nb = document.querySelector('.nb'), o = document.querySelector('.obj'); if (!nb || !o) return; nb.textContent = '' + n; const st = (k: number) => IC.star.repeat(k);
    o.innerHTML = d.par ? `<span class="${n > (d.two ?? d.par) ? 'ko' : ''}">${st(2)}${d.two}</span><span class="${n > d.par ? 'ko' : ''}">${st(3)}${d.par}</span>` : '';
    const u = document.querySelector('.sup'); if (u) { const s = this.cur, m = s[S.MODE]; let x = s[S.KEYS] ? `<span class="keys">${IC.key.repeat(s[S.KEYS])}</span>` : ''; if (m === MODE.REC || m === MODE.PLAY) { const N = this.L.a[s[S.PAD]], i = s[S.IDX]; x += `<span class="rec">${Array.from({ length: N }, (_, k) => { const on = m === MODE.REC ? k < i : true, dir = m === MODE.REC ? s[S.REC + k] : this.moves[this.moves.length - i - N + k]; return `<i class="${m === MODE.PLAY && k < i ? 'done' : ''}">${on ? IC.next.replace('<svg', `<svg style="transform:rotate(${dir * 90 - 90}deg)"`) : ''}</i>` }).join('')}</span>` } u.innerHTML = x }
  }
  go(d: number) { audio.wake(); if (this.over || this.sol) return; if (this.stage.busy) { this.queue = d; return } this.move(d) }
  private move(d: number) {
    if (this.over) return; const ev: Ev[] = [], n = step(this.L, this.cur, d, ev); if (!n) { this.stage.bump(d); buzz(save.set.vib, 8); return }
    this.hist.push(n); this.moves.push(d); save.stats.moves++; this.before = []; document.querySelectorAll('.say,.geste').forEach(x => x.remove()); if (this.hintA && (this.moves.length > this.hintAt || this.hintA.moves[this.moves.length - 1 - this.hintFrom] !== d)) { this.hintN = 0; this.hintA = null } const end = this.stage.play(ev, n); if (ev.some(e => e.k === 'use' || e.k === 'obj')) buzz(save.set.vib, 12); this.stats(); if (n[S.WON]) { this.over = true; const k = this.token, r = this.credit(); setTimeout(() => { if (k === this.token) this.victory(r) }, end * 1000 + 950) } this.keep();
  }
  undo() {
    if (this.scr !== 'play' || this.over || this.sol) return; if (this.hist.length < 2) { if (!this.before.length) return; for (const m of this.before) { this.hist.push(step(this.L, this.cur, m)!); this.moves.push(m) } this.before = [] } else { this.hist.pop(); this.moves.pop() } this.undone++; this.queue = -1; save.stats.undos++; this.hintN = 0; this.hintA = null; this.stage.clearHint(); say(''); this.stage.sync(this.cur); audio.play('undo'); buzz(save.set.vib, 6); this.stats(); this.keep() }
  restart() { if (!this.moves.length || this.over && !document.querySelector('.vic')) return; if (this.over || this.sol) return this.start(this.data, this.kind, [], this.afterEdit); this.before = this.moves; this.hist = [this.L.init]; this.moves = []; this.queue = -1; this.hintN = 0; this.hintA = null; say(''); this.stage.clearHint(); this.stage.sync(this.cur); audio.play('undo'); this.stats(); this.keep() }
  async hint() {
    if (this.over || this.sol) return; const k = this.token, n = this.moves.length; if (!this.hintA) { const a = await solveAsync(this.data.rows, this.cur, 120000).catch(() => null); if (k !== this.token || n !== this.moves.length) return; if (!a || a.verdict === 'unknown') return say(t('unsure')); if (a.verdict === 'impossible') { say(t('dead')); const u = document.querySelector('.big'); u?.classList.remove('warn'); void (u as HTMLElement)?.offsetWidth; u?.classList.add('warn'); return } this.hintA = a; this.hintAt = n + a.acts[0].at; this.hintFrom = n; this.hintN = 0; save.stats.hints++ }
    const a = this.hintA, x = a.acts[0]; this.hintN = Math.min(3, this.hintN + 1); if (this.hintN === 1) { const key = x.kind === 'use' ? { [T.LEVER]: 'lever', [T.TIMER]: 'timer', [T.INVERTER]: 'inv', [T.PIVOT]: 'pivot' }[x.t] ?? 'lever' : { unlock: 'lock' }[x.kind as string] ?? x.kind; say(t('h.' + key), 4200) } else { this.stage.clearHint(); this.stage.mark(x.c); if (this.hintN === 3) { const done = n - this.hintFrom, m = a.moves.slice(done, x.at + 1).slice(0, 7), p = a.path.slice(done, x.at + 1).slice(0, 7); this.stage.arrows(m.map((d, i) => ({ c: p[i], d }))) } }
  }
  pause() {
    if (this.over || document.querySelector('.mod')) return; const shut = modal('', b => { b.append(el('h2', '', t('pause')), button('btn go', t('resume'), () => { tap(); shut() }), button('btn sub', t('restart'), () => { tap(); shut(); this.restart() }), button('btn sub', t('settings'), () => { tap(); shut(); this.settings() }), button('btn sub', t('quit'), () => { tap(); shut(); this.leave() })) }, () => { });
  }
  private leave() { const out = () => this.afterEdit ? this.afterEdit() : this.kind === 'camp' ? this.worlds(this.data.world) : this.kind === 'mine' ? this.editor() : this.home(); if (!this.moves.length || this.sol) return out(); const saved = this.kind !== 'shared' && !this.afterEdit; this.ask(t('quitQ'), saved ? t('quitP') : '', t('quit'), out, t('stay')) }
  ask(title: string, text: string, yes: string, on: () => void, no = t('cancel')) { const shut = modal('', b => { b.append(el('h2', '', title)); if (text) b.append(el('p', '', text)); b.append(button('btn go', no, () => { tap(); shut() }), button('btn sub', yes, () => { tap(); shut(); on() })) }, () => { }) }

  /** Enregistre la victoire à l'instant où elle a lieu : fermer le jeu pendant l'animation ne perd rien. */
  private credit() {
    const d = this.data, n = this.moves.length, st = d.par ? n <= d.par ? 3 : n <= (d.two ?? d.par) ? 2 : 1 : 1, real = !this.afterEdit && this.kind !== 'shared', kept = save.best[d.id], old = kept === OLD ? undefined : kept; let news: string[] = []; const before = allStars();
    if (real) {
      save.stats.wins++; if (old === undefined || n < old) save.best[d.id] = n; save.stars[d.id] = Math.max(save.stars[d.id] ?? 0, st); if (this.kind === 'camp' && st === 3 && !this.undone && d.world >= 4) save.stats.clean++; if (this.cur[S.E] !== 255) save.stats.echo++;
      if (this.kind === 'camp' && this.cur[S.RUNE]) { const s = SECRETS.find(x => x.world === d.world); if (s && !save.runes.includes(s.id)) { save.runes.push(s.id); news.push(t('secret')) } }
      if (this.kind === 'daily') { const k = d.id.slice(2), y = new Date(); y.setDate(y.getDate() - 1); if (save.daily.last !== k) { save.daily.streak = save.daily.last === day(y) ? save.daily.streak + 1 : 1; save.daily.last = k } save.daily.done[k] = Math.max(save.daily.done[k] ?? 0, st); const ks = Object.keys(save.daily.done).sort(); while (ks.length > 60) delete save.daily.done[ks.shift()!] }
      const now = allStars(); if (LOOKS.some(l => l.stars > before && l.stars <= now)) news.push(t('newLook')); news.push(...earn().map(k => t('trophy') + ' ' + t('t.' + k))); save.cur = null; flush();
    }
    return { st, old, news, real };
  }
  private victory({ st, old, news, real }: { st: number; old: number | undefined; news: string[]; real: boolean }) {
    const d = this.data, n = this.moves.length; buzz(save.set.vib, [20, 60, 30]); document.querySelector('.hud')?.setAttribute('hidden', '');
    modal('vic', (b, shut) => {
      const nx = this.kind === 'camp' && d.id[0] !== 's' ? LEVELS[LEVELS.indexOf(d) + 1] : null, e = el('div', 'etoiles', IC.star.repeat(3)); b.append(e); [...e.children].forEach((x, i) => { if (i < st) setTimeout(() => { if (x.isConnected) { x.classList.add('y'); audio.play('star', i) } }, 180 + i * 330) });
      const best = real && old !== undefined ? Math.min(old, n) : n; b.append(el('h2', '', t('win' + st)), el('div', 'res', `<div><b>${n}</b><small>${t('moves')}</small></div>${real && old !== undefined ? `<div><b>${best}</b><small>${n < old ? t('newRec') : t('record')}</small></div>` : ''}${d.par && st < 3 ? `<div><b>${d.par}</b><small>${t('perfect')}</small></div>` : ''}`));
      const go = (f: () => void) => () => { tap(); shut(); f() }, r = el('div', 'duo'); r.append(button('ic', IC.back, go(() => this.afterEdit ? this.afterEdit() : this.kind === 'camp' ? this.worlds(d.world) : this.kind === 'mine' ? this.editor() : this.home()), t('back')), button('ic', IC.reset, go(() => this.start(d, this.kind, [], this.afterEdit)), t('replay')));
      if (nx && levelOpen(nx.id)) r.append(button('btn go', t('next') + IC.next, go(() => this.start(nx, 'camp')))); else r.append(button('btn go', this.afterEdit ? t('editor') : t('close'), go(() => this.afterEdit ? this.afterEdit() : this.kind === 'camp' ? this.worlds(d.world) : this.home()))); b.append(r);
    }); news.forEach((x, i) => setTimeout(() => say(x, 2600), 1300 + i * 2700));
  }
  /** Déroule une solution prouvée, pas à pas (éditeur). */
  showSolution(d: LevelData, m: number[], back: () => void) { this.start(d, 'mine', [], back); this.sol = m.slice(); this.demoT = 1.1 }

  async daily() {
    const k = day(), c = save.daily.cache; if (c?.key === k) return this.start(c.level, 'daily', save.cur?.id === 'j-' + k ? save.cur.moves : []); const tk = ++this.token; let bar: HTMLElement | null = null; const shut = modal('', b => { b.append(el('h2', '', t('daily')), el('p', '', t('wait')), el('div', 'pct', '<i style="width:3%"></i>')); bar = b.querySelector('i') }, () => { this.token++ });
    const r = await dailyAsync(k, p => { if (bar) bar.style.width = 3 + p * 97 + '%' }).catch(() => null); if (tk !== this.token) return; shut(); if (!r) return say(t('fail')); const par = r.moves.length, level: LevelData = { v: 1, id: 'j-' + k, world: r.world, rows: r.rows, par, two: Math.ceil(par * 1.35) + 1 }; delete save.best[level.id]; save.daily.cache = { key: k, level }; store(); this.start(level, 'daily');
  }

  /* ---------- panneaux ---------- */
  private head(b: HTMLElement, title: string, shut: () => void) { const h = el('div', 'tete'); h.append(el('h2', '', title), button('ic', IC.close, () => { tap(); shut() }, t('close'))); b.append(h) }
  trophies() {
    const h = Math.floor(save.stats.time / 3600), mn = Math.floor(save.stats.time / 60) % 60, p = percent(); modal('large', (b, shut) => { this.head(b, t('trophies'), shut); b.append(el('div', 'lig', `<span>${t('progress')}</span><b>${p} %</b>`), el('div', 'pct', `<i style="width:${p}%"></i>`), el('div', 'sta', [[LEVELS.filter(l => won(l.id)).length + '/30', 'rooms'], [save.stats.moves, 'moves'], [save.stats.undos, 'undos'], [save.daily.streak, 'streak'], [save.stats.hints, 'hints'], [h ? `${h} h ${mn}` : `${mn} min`, 'hours']].map(([v, k]) => `<div><b>${v}</b>${t(k as string)}</div>`).join('')), el('div', 'tro', TROPHIES.map(([k]) => `<div class="${save.trophies.includes(k) ? 'ok' : ''}"><b>${t('t.' + k)}</b>${t('t.' + k + '.d')}</div>`).join(''))) }, () => { });
  }
  looks() {
    let i = Math.max(0, LOOKS.findIndex(l => l.id === save.look)); const s = this.screen('looks', 'persos'); this.demo = null; const L = parseLevel({ rows: ['_ . _', '. @ .', '_ . _'] }, true); this.insets(); this.stage.load(L, nextLevel().world, { intro: true });
    const nm = el('h2'), info = el('div', 'count'), nav = el('div', 'nav'), row = el('div', 'nav'), ok = button('btn go', '', () => { tap(); if (lookOpen(LOOKS[i].id)) { save.look = LOOKS[i].id; store(); draw() } }); ok.style.minWidth = '210px';
    const draw = () => { const l = LOOKS[i], o = lookOpen(l.id); this.stage.setLook(l); nm.textContent = l.id[0].toUpperCase() + l.id.slice(1); info.innerHTML = o ? '' : `${IC.lock}${allStars()} / ${l.stars}${IC.star}`; info.style.minHeight = '26px'; ok.textContent = save.look === l.id ? t('chosen') : t('choose'); ok.disabled = !o || save.look === l.id }, mv = (d: number) => () => { tap(); i = (i + d + LOOKS.length) % LOOKS.length; draw() };
    nav.append(button('ic', IC.back, mv(-1), '←'), nm, button('ic', IC.next, mv(1), '→')); nm.style.cssText = 'min-width:170px;text-align:center'; row.append(button('ic', IC.close, () => { tap(); this.stage.setLook(LOOKS.find(l => l.id === save.look)!); this.home() }, t('back')), ok); s.append(nav, info, row); draw();
  }
  settings() {
    modal('', (b, shut) => {
      this.head(b, t('settings'), shut); const S1 = save.set, line = (k: string, c: HTMLElement) => { const l = el('div', 'lig', `<span>${t(k)}</span>`); c.setAttribute('aria-label', t(k)); l.append(c); b.append(l) }, range = (k: 'music' | 'sfx') => { const r = el('input'); r.type = 'range'; r.min = '0'; r.max = '1'; r.step = '.05'; r.value = '' + S1[k]; r.oninput = () => { S1[k] = +r.value; audio.wake(); audio.volumes(S1.music, S1.sfx); store() }; r.onchange = () => k === 'sfx' && audio.play('key'); line(k, r) }, sw = (k: 'vib' | 'pad' | 'calm') => { const x = button('sw', '', () => { S1[k] = !S1[k]; x.setAttribute('aria-checked', '' + S1[k]); this.stage.calm = S1.calm; tap(); if (k === 'vib') buzz(S1.vib, 25); store() }); x.setAttribute('role', 'switch'); x.setAttribute('aria-checked', '' + S1[k]); line(k, x) };
      range('music'); range('sfx'); sw('vib'); sw('pad'); sw('calm'); const se = el('select', '', Object.entries(LANGS).map(([k, [n]]) => `<option value="${k}" ${k === S1.lang ? 'selected' : ''}>${n}</option>`).join('')), again = () => { if (this.scr === 'home') this.home(); else if (this.scr === 'play') this.start(this.data, this.kind, this.moves.slice(), this.afterEdit) }; se.onchange = () => { S1.lang = se.value; setLang(S1.lang); store(); shut(); again(); this.settings() }; line('lang', se);
      if (this.scr === 'home') b.append(button('btn sub', t('wipe'), () => { tap(); shut(); this.ask(t('wipeQ'), t('wipeP'), t('erase'), () => { wipe(); migrate(); this.stage.setLook(LOOKS[0]); this.home() }) })); else { const x = b.querySelector('.tete button') as HTMLButtonElement; x.addEventListener('click', () => { if (S1.pad !== !!document.querySelector('.pad')) again() }) }
    });
  }
  async others() {
    modal('large', async (b, shut) => { this.head(b, t('others'), shut); const g = el('div', 'jeux'); b.append(g); try { const r = await fetch('../jeux/liste.json'); if (!r.ok) throw 0; const l = await r.json() as { id: string; nom: string; mot: string }[]; g.append(...l.filter(j => j.id !== 'retour-impossible').map(j => { const a = el('a'); a.href = `https://mrtataf.github.io/${encodeURIComponent(j.id)}/`; const i = new Image(); i.src = `../jeux/${encodeURIComponent(j.id)}.jpg`; i.alt = ''; i.loading = 'lazy'; const n = el('b'), m = el('span'); n.textContent = j.nom; m.textContent = j.mot; a.append(i, n, m); return a })) } catch { const a = el('a', 'btn sub', 'mrtataf.github.io/jeux'); a.href = 'https://mrtataf.github.io/jeux/'; a.target = '_blank'; a.rel = 'noopener'; a.style.gridColumn = '1/-1'; g.append(a) } }, () => { });
  }
  editor(open?: string) { this.demo = null; const e = new Editor(this, () => this.home()); if (open) e.open(open); else e.list() }
  /** L'éditeur emprunte l'écran et la scène. */
  borrow(name: string, cls: string) { return this.screen(name, cls) }
  layout() { this.insets() }
  /** Une nouvelle version attend : on l'installe au prochain passage par l'accueil. */
  refresh() { if (this.scr === 'home' && !document.querySelector('.mod')) location.reload(); else this.resetHome = true }
}
