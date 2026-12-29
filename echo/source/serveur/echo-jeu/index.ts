// src/moteur.js
var DX = [0, 1, 0, -1];
var DY = [-1, 0, 1, 0];
var ATTENDRE = 4;
var K = { vide: 0, mur: 1, sol: 2, sortie: 3, porte: 4, pont: 5, asc: 6, fleche: 7, tele: 8, laser: 9, recep: 10, miroir: 11, present: 12, passe: 13, silence: 14, fragile: 15, fosse: 16, plaque: 17, levier: 18, ordre: 19, duo: 20 };
var SIMPLE = { " ": { k: "vide" }, "#": { k: "mur" }, ".": { k: "sol" }, S: { k: "sol", dep: 1 }, E: { k: "sortie" }, o: { k: "sol", caisse: 1 }, "*": { k: "sol", cristal: 1 }, "~": { k: "silence" }, ",": { k: "fragile" }, _: { k: "fosse" }, "^": { k: "fleche", d: 0 }, ">": { k: "fleche", d: 1 }, v: { k: "fleche", d: 2 }, "<": { k: "fleche", d: 3 }, "/": { k: "miroir", m: 0 }, "\\": { k: "miroir", m: 1 }, "1": { k: "sol", h: 1 }, "=": { k: "sol", h: 0.5 }, N: { k: "present" }, P: { k: "passe" } };
var CAN = "abcdfgh";
var canal = (c) => {
  let m = 0;
  for (const x of c || "") m |= 1 << CAN.indexOf(x);
  return m;
};
function compiler(L) {
  const H2 = L.map.length, W = Math.max(...L.map.map((r) => r.length)), n = W * H2;
  const C = { L, W, H: H2, n, T: L.t, k: new Uint8Array(n), d: new Uint8Array(n), h: new Float32Array(n), def: Array(n), bit: new Int8Array(n).fill(-1), dep: -1, caisses: [], cristaux: [], ouvrants: [], fragiles: [], fosses: [], miroirs: [], lasers: [], recep: [], plaques: [], minut: [], ordres: {}, duos: {}, tele: {}, plats: [], gardes: [], per: 1 };
  for (let y = 0; y < H2; y++) for (let x = 0; x < W; x++) {
    const ch = L.map[y][x] || " ", i = y * W + x, u = CAN.indexOf(ch.toLowerCase());
    const o = L.d?.[ch] || SIMPLE[ch] || (u >= 0 ? ch === CAN[u] ? { k: "plaque", c: ch } : { k: "porte", c: CAN[u] } : null);
    if (!o) throw Error("case inconnue « " + ch + " » dans " + L.id);
    C.k[i] = K[o.k];
    C.def[i] = o;
    C.d[i] = o.d || 0;
    C.h[i] = o.h || 0;
    const met = (l) => {
      C.bit[i] = l.length;
      l.push(i);
    };
    if (o.dep) C.dep = i;
    if (o.caisse) C.caisses.push(i);
    if (o.cristal) C.cristaux.push(i);
    if (o.k === "porte" || o.k === "pont" || o.k === "asc") {
      met(C.ouvrants);
      if (o.ry) C.per = ppcm(C.per, o.ry[0]);
    }
    if (o.k === "fleche" && o.c) met(C.ouvrants);
    if (o.k === "fragile") met(C.fragiles);
    if (o.k === "fosse") met(C.fosses);
    if (o.k === "miroir") met(C.miroirs);
    if (o.k === "laser") C.lasers.push(i);
    if (o.k === "recep") C.recep.push(i);
    if (o.k === "plaque") {
      C.plaques.push(i);
      if (o.tps) met(C.minut);
    }
    if (o.k === "ordre") (C.ordres[o.c] ||= [])[o.i - 1] = i;
    if (o.k === "duo") (C.duos[o.c] ||= []).push(i);
    if (o.k === "tele") (C.tele[o.p || "x"] ||= []).push(i);
  }
  C.duoL = Object.values(C.duos).flat();
  C.ordL = Object.keys(C.ordres);
  C.jumeau = {};
  for (const p of Object.values(C.tele)) if (p.length === 2) {
    C.jumeau[p[0]] = p[1];
    C.jumeau[p[1]] = p[0];
  }
  for (const p of L.mv || []) {
    const ch = p.p.map(([x, y]) => y * W + x), k = p.k || 2, b = p.b ?? 2;
    C.plats.push({ ch, k, b, c: canal(p.c), cyc: 2 * ((ch.length - 1) * k + b) });
    if (!p.c) C.per = ppcm(C.per, C.plats.at(-1).cyc);
  }
  for (const g of L.gd || []) {
    C.gardes.push({ i: g.y * W + g.x, d: g.d, k: g.k || 1 });
    C.per = ppcm(C.per, g.k || 1);
  }
  if (C.dep < 0) {
    if (!L.libre) throw Error("pas de départ : " + L.id);
    C.dep = 0;
    C.sansDep = 1;
  }
  return C;
}
var pgcd = (a, b) => b ? pgcd(b, a % b) : a;
var ppcm = (a, b) => a * b / pgcd(a, b);
function posPlat(p, t) {
  const n = p.ch.length - 1;
  let u = t % p.cyc;
  const demi = p.cyc / 2;
  const r = u >= demi;
  if (r) u -= demi;
  const a = Math.max(0, Math.min(n, Math.floor((u - p.b) / p.k) + 1));
  const v = u < p.b ? 0 : a;
  return r ? n - v : v;
}
function debut(C, n, joueur = true) {
  const s = { t: 0, n, j: joueur ? n - 1 : -1, a: new Int16Array(n).fill(C.dep), viv: (1 << n) - 1, cs: C.caisses.slice(), cri: (1 << C.cristaux.length) - 1, lev: 0, tim: C.minut.map(() => 0), ord: C.ordL.map(() => 0), duo: C.duoL.map(() => 9), ver: 0, cas: 0, comb: 0, mir: 0, ouv: 0, pl: C.plats.map((p) => p.c ? 0 : posPlat(p, 0)), gp: C.gardes.map((g) => g.i), gd: C.gardes.map((g) => g.d), can: 0, fin: 0 };
  C.miroirs.forEach((i, b) => {
    if (C.def[i].m) s.mir |= 1 << b;
  });
  signaux(C, s, null);
  return s;
}
var hauteur = (C, s, i) => C.k[i] === K.asc ? s.ouv >> C.bit[i] & 1 : C.h[i];
var surPlat = (C, s, i) => {
  for (let p = 0; p < C.plats.length; p++) if (C.plats[p].ch[s.pl[p]] === i) return true;
  return false;
};
var sensFleche = (C, s, i) => (C.d[i] + (C.bit[i] >= 0 && s.ouv >> C.bit[i] & 1 ? 2 : 0)) % 4;
function praticable(C, s, i, d, q) {
  switch (C.k[i]) {
    case K.mur:
    case K.laser:
    case K.recep:
    case K.miroir:
      return false;
    case K.vide:
      return surPlat(C, s, i);
    case K.porte:
    case K.pont:
      return !!(s.ouv >> C.bit[i] & 1);
    case K.fosse:
      return !!(s.comb >> C.bit[i] & 1) || q === 2;
    case K.fragile:
      return !(s.cas >> C.bit[i] & 1);
    case K.present:
      return q === 1;
    case K.passe:
      return q === 0;
    case K.fleche:
      return sensFleche(C, s, i) !== (d + 2) % 4;
    case K.tele:
    case K.sortie:
      return q !== 2;
  }
  return true;
}
var voisin = (C, i, d) => {
  const x = i % C.W + DX[d], y = (i / C.W | 0) + DY[d];
  return x < 0 || y < 0 || x >= C.W || y >= C.H ? -1 : y * C.W + x;
};
function essai(C, s, q, d) {
  const de = s.a[q], v = voisin(C, de, d), moi = q === s.j ? 1 : 0;
  if (v < 0 || C.k[de] === K.fleche && sensFleche(C, s, de) === (d + 2) % 4) return 0;
  if (C.k[v] === K.miroir) return Math.abs(hauteur(C, s, de) - C.h[v]) <= 0.5 ? 3 : 0;
  if (!praticable(C, s, v, d, moi) || Math.abs(hauteur(C, s, de) - hauteur(C, s, v)) > 0.5) return 0;
  if (s.cs.includes(v)) {
    const w = voisin(C, v, d);
    if (w < 0 || s.cs.includes(w) || !praticable(C, s, w, d, 2) || hauteur(C, s, v) !== hauteur(C, s, w)) return 0;
    for (let o = 0; o < s.n; o++) if (s.viv >> o & 1 && s.a[o] === w) return 0;
    return 2;
  }
  return 1;
}
var occupe = (C, s, i) => {
  for (let o = 0; o < s.n; o++) if (s.viv >> o & 1 && s.a[o] === i) return true;
  return s.cs.includes(i);
};
var poids = (s, i) => {
  let n = 0;
  for (let o = 0; o < s.n; o++) if (s.viv >> o & 1 && s.a[o] === i) n++;
  return n + (s.cs.includes(i) ? 1 : 0);
};
function quitte(C, s, i, ev) {
  if (C.k[i] === K.fragile && !(s.cas >> C.bit[i] & 1) && !occupe(C, s, i)) {
    s.cas |= 1 << C.bit[i];
    ev?.push({ e: "casse", i });
  }
}
function arrive(C, s, i, q, ev) {
  const o = C.def[i];
  if (C.k[i] === K.levier) {
    s.lev ^= canal(o.c);
    ev?.push({ e: "levier", i, q });
  }
  if (C.k[i] === K.ordre) {
    const c = C.ordL.indexOf(o.c), n = C.ordres[o.c].length;
    if (s.ord[c] < n) {
      if (o.i === s.ord[c] + 1) {
        s.ord[c]++;
        ev?.push({ e: "ordre", i, q, n: o.i });
      } else if (o.i > s.ord[c] + 1 || s.ord[c] > 0 && o.i !== s.ord[c]) {
        s.ord[c] = o.i === 1 ? 1 : 0;
        ev?.push({ e: "faux", i, q });
      }
    }
  }
  if (C.k[i] === K.duo) {
    s.duo[C.duoL.indexOf(i)] = 0;
    ev?.push({ e: "duo", i, q });
  }
  if (q >= 0) {
    const c = C.cristaux.indexOf(i);
    if (c >= 0 && s.cri >> c & 1) {
      s.cri ^= 1 << c;
      ev?.push({ e: "cristal", i, q });
    }
  }
}
function rayons(C, s) {
  return C.lasers.map((i0) => {
    const o = C.def[i0], pts = [i0];
    let i = i0, d = o.d || 0, touche = -1;
    if (o.c && !((s.can & canal(o.c)) === canal(o.c)) !== !!o.inv) return { pts: [i0], fin: -1, coupe: 1 };
    for (let g = 0; g < 200; g++) {
      const v = voisin(C, i, d);
      if (v < 0) break;
      i = v;
      pts.push(i);
      const k = C.k[i];
      if (k === K.recep) {
        touche = i;
        break;
      }
      if (k === K.miroir) {
        const m = s.mir >> C.bit[i] & 1;
        d = m ? [3, 2, 1, 0][d] : [1, 0, 3, 2][d];
        continue;
      }
      if (k === K.mur || k === K.laser || C.h[i] >= 1 || k === K.porte && !(s.ouv >> C.bit[i] & 1) || k === K.asc && s.ouv >> C.bit[i] & 1) break;
      if (occupe(C, s, i)) break;
    }
    return { pts, fin: touche };
  });
}
function signaux(C, s, ev) {
  let c = s.lev;
  for (const i of C.plaques) {
    const o = C.def[i];
    let on = poids(s, i) >= (o.n || 1);
    if (o.tps) {
      const b = C.bit[i];
      if (on) s.tim[b] = o.tps;
      else if (s.tim[b] > 0) {
        if (s.t > 0) s.tim[b]--;
      }
      on = s.tim[b] > 0;
    }
    if (on) c |= canal(o.c);
  }
  C.ordL.forEach((x, i) => {
    if (s.ord[i] === C.ordres[x].length) c |= canal(x);
  });
  if (C.duoL.length) {
    for (const x in C.duos) {
      const l = C.duos[x], w = C.def[l[0]].w || 0, m = canal(x);
      if (!(s.ver & m) && l.every((i) => s.duo[C.duoL.indexOf(i)] <= w)) {
        s.ver |= m;
        ev?.push({ e: "accord", i: l[0], l });
      }
    }
    for (let i = 0; i < s.duo.length; i++) s.duo[i] = Math.min(9, s.duo[i] + 1);
  }
  c |= s.ver;
  if (C.lasers.length) {
    s.can = c | s.can & canalRecep(C);
    for (const r of rayons(C, s)) if (r.fin >= 0) c |= canal(C.def[r.fin].c);
  }
  const avant = s.can;
  s.can = c;
  if (ev && c !== avant) ev.push({ e: "canal", on: c & ~avant, off: avant & ~c });
  for (let b = 0; b < C.ouvrants.length; b++) {
    const i = C.ouvrants[b], o = C.def[i];
    let on = true;
    if (o.ry) on = (s.t + (o.ry[2] || 0)) % o.ry[0] < o.ry[1];
    if (o.c) {
      const m = canal(o.c);
      on = on && (o.ou ? !!(c & m) : (c & m) === m);
    }
    if (o.inv) on = !on;
    const est = !!(s.ouv >> b & 1);
    if (on === est) continue;
    if (!on && (C.k[i] === K.porte || C.k[i] === K.pont) && occupe(C, s, i)) continue;
    s.ouv ^= 1 << b;
    ev?.push({ e: on ? "ouvre" : "ferme", i });
  }
}
var canalRecep = (C) => C.cr ??= C.recep.reduce((m, i) => m | canal(C.def[i].c), 0);
function efface(C, s, q, ev, pq) {
  if (!(s.viv >> q & 1)) return;
  s.viv &= ~(1 << q);
  ev?.push({ e: "efface", q, i: s.a[q], pq });
  quitte(C, s, s.a[q], ev);
  if (q === s.j) s.fin = -1;
}
function avance(C, s, actes, ev) {
  const av = C.gardes.length ? s.a.slice() : null;
  for (let q = 0; q < s.n; q++) {
    const d = actes[q];
    if (!(s.viv >> q & 1) || d === void 0 || d > 3) continue;
    const r = essai(C, s, q, d), de = s.a[q];
    if (!r) {
      ev?.push({ e: "bute", q, d, i: de });
      continue;
    }
    let v = voisin(C, de, d);
    if (r === 3) {
      s.mir ^= 1 << C.bit[v];
      ev?.push({ e: "miroir", i: v, q, d });
      continue;
    }
    if (r === 2) {
      const w = voisin(C, v, d), n = s.cs.indexOf(v);
      if (C.k[w] === K.fosse && !(s.comb >> C.bit[w] & 1)) {
        s.comb |= 1 << C.bit[w];
        s.cs.splice(n, 1);
        ev?.push({ e: "comble", i: w, de: v, q });
      } else {
        s.cs[n] = w;
        arrive(C, s, w, -1, ev);
        ev?.push({ e: "pousse", i: w, de: v, q });
      }
    }
    s.a[q] = v;
    quitte(C, s, de, ev);
    if (C.k[v] === K.tele && C.jumeau[v] !== void 0) {
      const w = C.jumeau[v];
      s.a[q] = w;
      ev?.push({ e: "tele", q, de: v, i: w });
      v = w;
    }
    arrive(C, s, v, q, ev);
  }
  s.t++;
  C.plats.forEach((p, b) => {
    const a = s.pl[b];
    let z = a;
    if (!p.c) z = posPlat(p, s.t);
    else if (s.t % p.k === 0) z = Math.max(0, Math.min(p.ch.length - 1, a + ((s.can & p.c) === p.c ? 1 : -1)));
    if (z === a) return;
    const de = p.ch[a], i = p.ch[z];
    for (let q = 0; q < s.n; q++) if (s.a[q] === de && s.viv >> q & 1) s.a[q] = i;
    const n = s.cs.indexOf(de);
    if (n >= 0) s.cs[n] = i;
    s.pl[b] = z;
    ev?.push({ e: "plat", b, i, de });
  });
  C.gardes.forEach((g, b) => {
    if (s.t % g.k === 0) {
      const v = voisin(C, s.gp[b], s.gd[b]);
      if (v < 0 || s.cs.includes(v) || !praticable(C, s, v, s.gd[b], 2) || C.k[v] === K.fosse || C.h[v] !== C.h[s.gp[b]]) {
        s.gd[b] = (s.gd[b] + 2) % 4;
        ev?.push({ e: "demitour", b });
      } else {
        const de = s.gp[b];
        for (let q = 0; q < s.n; q++) if (s.a[q] === de && av[q] === v) efface(C, s, q, ev, "garde");
        s.gp[b] = v;
      }
    }
    for (let q = 0; q < s.n; q++) if (s.a[q] === s.gp[b]) efface(C, s, q, ev, "garde");
  });
  for (let q = 0; q < s.n; q++) if (q !== s.j && C.k[s.a[q]] === K.silence) efface(C, s, q, ev, "silence");
  signaux(C, s, ev);
  if (!s.fin && s.j >= 0 && C.L.fin === "echo") {
    for (let q = 0; q < s.j; q++) if (s.viv >> q & 1 && C.k[s.a[q]] === K.sortie && !s.cri) {
      s.fin = 1;
      ev?.push({ e: "gagne", i: s.a[q], q });
    }
  } else if (!s.fin && s.j >= 0 && C.k[s.a[s.j]] === K.sortie && !s.cri) {
    s.fin = 1;
    ev?.push({ e: "gagne", i: s.a[s.j] });
  }
  return s;
}
var Partie = class {
  constructor(L) {
    this.L = L;
    this.C = compiler(L);
    this.max = L.e;
    this.echos = [];
    this.relance();
  }
  relance() {
    this.s = debut(this.C, this.echos.length + 1);
    this.rec = [];
    this.etat = "pret";
  }
  pas(acte, ev) {
    if (this.etat === "gagne") return "gagne";
    this.etat = "joue";
    const t = this.s.t;
    this.rec.push(acte);
    avance(this.C, this.s, [...this.echos.map((e) => e[t] ?? ATTENDRE), acte], ev);
    if (this.s.fin === 1) return this.etat = "gagne";
    if (this.s.fin === -1) return this.etat = "efface";
    if (this.s.t >= this.C.T) return this.etat = "temps";
    return "joue";
  }
  /** Fin de boucle, volontaire ou au chronomètre. Vrai si un nouvel ÉCHO est né. */
  boucle() {
    const naît = this.etat !== "efface" && this.echos.length < this.max && this.rec.length > 0;
    if (naît) this.echos.push(this.rec.slice());
    this.relance();
    return naît;
  }
  retire() {
    this.echos.pop();
    this.relance();
  }
  zero() {
    this.echos = [];
    this.relance();
  }
  get actions() {
    return [...this.echos, this.rec].reduce((n, r) => n + r.filter((a) => a < 4).length, 0);
  }
};
function verifie(L, boucles) {
  if (!Array.isArray(boucles) || !boucles.length || boucles.length > L.e + 1) return { ok: false };
  const p = new Partie(L);
  const traj = [];
  for (let b = 0; b < boucles.length; b++) {
    const r = boucles[b], tr = [p.s.a[p.s.j]];
    if (!r.length || r.length > L.t) return { ok: false };
    let f = "joue";
    for (const a of r) {
      if (!(a >= 0 && a <= 4) || f !== "joue") return { ok: false };
      f = p.pas(a);
      tr.push(p.s.a[p.s.j]);
    }
    traj.push(tr);
    if (f === "gagne") return { ok: b === boucles.length - 1, echos: p.echos.length, actions: p.actions, pas: boucles.reduce((n, x) => n + x.length, 0), traj };
    if (f === "efface") return { ok: false };
    if (!p.boucle()) return { ok: false };
  }
  return { ok: false };
}
var code = (b) => b.map((r) => r.join("").replace(/(\d)\1{2,}/g, (m, c) => c + "x" + m.length + ".")).join("|");
var decode = (t) => t.split("|").map((r) => [...r.replace(/(\d)x(\d+)\./g, (m, c, n) => c.repeat(Math.min(400, +n)))].map(Number));

// src/reserve.js
var RESERVE = [
  { "t": 25, "e": 3, "map": [".#.a..", ".b,.#S", "A#####", ".#.#..", "B#####", "E....."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [2, 20, "4x4.033|403323443|03323x3.2x4."] },
  { "t": 34, "e": 2, "map": ["a~..S.", "......", ".....#", ".#####", "......", "#####B", "E....."], "d": { "B": { "k": "porte", "c": "a" } }, "r": [1, 26, "4x7.23x4.0|223x4.221x5.223x5."] },
  { "t": 29, "e": 2, "map": ["S....a", "..b...", "#####A", "......", "###B##", "E....."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 24, "41x5.23x3.|1x5.2x3.33223x3."] },
  { "t": 30, "e": 2, "map": [".#...a", ".bS.#.", "#####A", "......", "..#.#.", "#####B", "#E...."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 23, "401x3.33233|01x3.22442x4.3x4."] },
  { "t": 28, "e": 2, "map": [".S...", ".#..b", ".a#..", "###A#", ".....", "B####", "E...."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 23, "32213001x4.2|112x3.4x3.23x3.22"] },
  { "t": 26, "e": 2, "map": [".....b", ".a....", "..S<.#", "####A#", "......", "#####B", "E....."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 21, "440301x4.|011224421223x5."] },
  { "t": 28, "e": 2, "map": [".....S", ".a...b", "A#####", "......", "##B###", "E....."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 23, "423x4.1x4.|23x5.22112233"] },
  { "t": 28, "e": 2, "map": ["...._b", "a.#...", ".....S", "####A#", "......", "####B#", ".....E"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 20, "3x4.0301x3.2110|4x5.324x6.2x3.1"] },
  { "t": 29, "e": 2, "map": [".a..b", "#....", "....S", "A####", ".....", "###B#", "E...."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 22, "003x3.441x3.|43x4.221x3.223x3."] },
  { "t": 30, "e": 2, "map": ["#..b##", "S.a...", "#*.#..", "#####.", "......", "##B###", ".....E"], "d": { "B": { "k": "porte", "c": "b" } }, "r": [1, 22, "4x5.120011|1x5.2x3.3x3.221x3."] },
  { "t": 29, "e": 2, "map": ["S#..a", "...#.", "..b..", "###A#", "#.#..", "###B#", "E...."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 22, "2110112233|4211212442x3.3x3."] },
  { "t": 31, "e": 2, "map": [".....", "l#..S", "##A##", "#.b..", "#B###", "....E"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" }, "l": { "k": "levier", "c": "a" } }, "r": [1, 22, "03x4.20112x3.|4x7.33223221x3."] },
  { "t": 28, "e": 2, "map": [".S...", ".....", "...~l", "##A##", ".b...", "###B#", "...E."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" }, "l": { "k": "levier", "c": "a" } }, "r": [1, 20, "1x3.220332x3.3|4x6.12x4.122"] },
  { "t": 28, "e": 2, "map": [".S...b", "a.....", "#####A", "......", "###B##", "..#...", "....E."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 21, "4x3.2301x5.|1x4.22442332212"] },
  { "t": 27, "e": 2, "map": ["b....S", "..#...", "a.....", "#A####", "......", "###B##", "...E.."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 21, "223x5.4400|4223x4.221122"] },
  { "t": 30, "e": 2, "map": ["S.~b..", "....#.", "...l..", "####.#", "......", "B#####", "..E..."], "d": { "B": { "k": "porte", "c": "b" }, "l": { "k": "levier", "c": "a" } }, "r": [1, 21, "4x7.12110|1x3.221223x4.2211"] },
  { "t": 27, "e": 2, "map": [".S....", ".b....", ".#...a", "A#####", "......", "###B##", "...E.."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 21, "1x4.2203x4.|4x3.232x3.1x3.22"] },
  { "t": 31, "e": 2, "map": ["ab>S..", "......", "###A##", "......", "......", "B#####", "....E."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 19, "233034x5.1|4x4.2x4.3x3.221x4."] },
  { "t": 26, "e": 2, "map": ["....S", ".....", "b...a", ".####", ".....", "####B", ".E..."], "d": { "B": { "k": "porte", "c": "b" } }, "r": [1, 23, "4x6.223x4.|223x4.221x4.223x3."] },
  { "t": 28, "e": 2, "map": ["...a..", "......", ".S..b.", "#####A", "......", "B#####", ".E...."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 21, "00114x4.122|1x4.223x5.221"] },
  { "t": 27, "e": 2, "map": [".....b", "....S.", "...a..", "##A###", "....*.", "##B###", "....E."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 19, "423440011|2332211332211"] },
  { "t": 28, "e": 2, "map": [".....", ".a.#S", "#.###", "...b#", "#....", "###B#", "#E..#"], "d": { "B": { "k": "porte", "c": "b" } }, "r": [1, 23, "4033232211|0332322112x3.33"] },
  { "t": 28, "e": 2, "map": ["....S.", "a.....", ".b..#.", "#A####", "......", "B#####", "....E."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 21, "23x4.412|23233223221x4."] },
  { "t": 29, "e": 2, "map": [".l~..", ".~.S.", ".b...", "###A#", ".....", "B####", ".E..."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" }, "l": { "k": "levier", "c": "a" } }, "r": [1, 18, "4x9.233|033112x4.3x3.221"] },
  { "t": 27, "e": 2, "map": [".b#.l.", ".S....", "...#..", "A#####", "......", "#####B", ".#...E"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" }, "l": { "k": "levier", "c": "a" } }, "r": [1, 20, "11014423x3.0|4423221x5.22"] },
  { "t": 26, "e": 2, "map": ["a.b.S", ".#...", "A####", "...#.", "B####", "...#.", "....E"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 20, "43x4.11|3x4.2x5.11211"] },
  { "t": 29, "e": 2, "map": ["....#.", "a.....", "..#..S", "#A####", "......", "B#####", "....E."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "a", "inv": 1 } }, "r": [1, 22, "03x5.440|03x4.2x3.3221x4."] },
  { "t": 27, "e": 2, "map": [".S...a", ".....#", "..b...", "###A##", "......", "####B#", "..E..#"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 20, "1x4.32233|112x3.44212233"] },
  { "t": 28, "e": 2, "map": ["a..b..", "....S.", "......", "#####A", "......", "#B####", "E....."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 19, "03x4.4x3.1x3.|4x3.12x3.3x4.223"] },
  { "t": 27, "e": 2, "map": ["..#S.", "a...b", "####A", "#....", "....#", "###B#", "E...."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 19, "23x3.1x4.|4412x3.32x3.3x3."] },
  { "t": 30, "e": 2, "map": [".S.a..", "......", "......", "###A##", ".....q", "#####B", ".E...."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "a", "inv": 1 }, "q": { "k": "levier", "c": "a" } }, "r": [1, 19, "44114x5.1|112x4.1131223x4."] },
  { "t": 27, "e": 2, "map": ["#.#..S", "....#.", "...a.b", "A#####", "......", "B#####", "..E#.."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 19, "4x3.223311|223x5.2x4.11"] },
  { "t": 28, "e": 2, "map": ["....#", "bSa..", "A####", ".....", "....*", "#B###", "..E#."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 17, "14x8.33|3221x4.23x3.221"] },
  { "t": 26, "e": 2, "map": [".....l", ".S#b..", "###A##", "..#...", ".#....", "##B###", "...E.#"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" }, "l": { "k": "levier", "c": "a" } }, "r": [1, 19, "01x4.4233|40112x4.3221"] },
  { "t": 26, "e": 2, "map": ["...*#", "..a.S", "##.##", "b#...", ".....", "##B##", "....E"], "d": { "B": { "k": "porte", "c": "b" } }, "r": [1, 19, "332x3.330|430232x5.11"] },
  { "t": 26, "e": 2, "map": [".S...a", "b.....", "####A#", "......", "#####B", ".....E"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 19, "1x4.23x5.|1x3.224x3.2122"] },
  { "t": 26, "e": 2, "map": ["S....", ".b...", "....a", "##A##", ".....", "###B#", "...E."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 19, "1x4.2203x3.|44112x3.42122"] },
  { "t": 27, "e": 2, "map": [".p.S.b", "......", "#####A", "......", "......", "B#####", "E....."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" }, "p": { "k": "plaque", "c": "a", "tps": 5 } }, "r": [1, 19, "4334x4.1x4.|112x4.3x5.22"] },
  { "t": 27, "e": 2, "map": [".a.bS", ".....", "#A###", ".....", ".....", "####B", "...E."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 18, "43x3.4x4.11|23x3.221x3.2x3.3"] },
  { "t": 26, "e": 2, "map": ["......", "..b#Sa", "#A####", "....##", "#.....", "##B###", "#..E.."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 18, "4x4.103x3.2|0332324212x3.1"] },
  { "t": 27, "e": 2, "map": ["...#a.", ".Sb...", "####A#", "#.....", "####B#", "E....."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 18, "1x3.0233|41x3.242x3.3x4."] },
  { "t": 28, "e": 2, "map": ["......", "*....S", "....l.", "A#####", "..##..", "B#####", "....E."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "a", "inv": 1 }, "l": { "k": "levier", "c": "a" } }, "r": [1, 18, "4x4.2302|3x5.2x5.1x4."] },
  { "t": 27, "e": 2, "map": ["....b.", ".S....", ".a....", "#####A", "......", "###B##", "..E..."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 18, "4x4.2001x3.|1x4.224233223"] },
  { "t": 27, "e": 2, "map": [".p#.S.", "#..b.#", "......", "####A#", "......", "B#####", "E..#.."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" }, "p": { "k": "plaque", "c": "a", "tps": 5 } }, "r": [1, 18, "23x3.04x3.211|4x3.2x4.3x4.22"] },
  { "t": 29, "e": 2, "map": [".a...", "#....", "..b.S", "####A", ".....", "B####", "..E.#"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 18, "003x3.4x3.122|4x5.223x4.2211"] },
  { "t": 27, "e": 2, "map": [".#aS..", "......", "....b.", "A#####", "......", "###B##", "....E."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 18, "4x4.341122|223x3.221x3.221"] },
  { "t": 29, "e": 2, "map": ["....S*", "..a#..", "..#...", "A#####", "..#*..", "..E.#."], "d": { "A": { "k": "porte", "c": "a" } }, "r": [1, 20, "413x3.2|332323221211023"] },
  { "t": 26, "e": 2, "map": [".#...a", "#b...S", "####A#", ".....#", "#B####", "#....E"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 18, "023x4.|3223x3.221x4."] },
  { "t": 26, "e": 2, "map": ["......", "...S..", "..b..a", "A#####", "......", "###B##", "....E."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 18, "4112443x3.|23x3.221x3.221"] },
  { "t": 27, "e": 2, "map": ["...#l", "..b..", "S....", "####A", "..#..", "####B", ".E..."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" }, "l": { "k": "levier", "c": "a" } }, "r": [1, 18, "4x7.011|01x4.02x6.3x3."] },
  { "t": 27, "e": 2, "map": ["S...b", "....a", "###A#", ".....", "....#", "###B#", "E...."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 18, "1x4.2440|41x3.2x6.3x3."] },
  { "t": 27, "e": 2, "map": ["..#S.", ".p..b", "####A", ".....", "....#", "B####", ".E..."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" }, "p": { "k": "plaque", "c": "a", "tps": 8 } }, "r": [1, 18, "2334x4.1x3.|412x3.323x3.221"] },
  { "t": 27, "e": 2, "map": [".#.bS", "p....", "####A", ".....", "#B###", "..E.#"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" }, "p": { "k": "plaque", "c": "a", "tps": 9 } }, "r": [1, 18, "23x4.41101|4x4.2x3.3x3.221"] },
  { "t": 26, "e": 2, "map": ["S....#", "..a...", "...b..", ".#####", "....*.", "###B##", "..E.#."], "d": { "B": { "k": "porte", "c": "b" } }, "r": [1, 17, "4x4.1x3.22|2x4.1x4.3223"] },
  { "t": 23, "e": 2, "map": ["*#..#", "..Tl.", "..S.T", "##A##", "....#", "B####", "E#.#."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "a", "inv": 1 }, "l": { "k": "levier", "c": "a" }, "T": { "k": "tele" } }, "r": [1, 15, "100212330|4x3.223322"] },
  { "t": 25, "e": 2, "map": [".#S.l", ".b...", "#A###", ".....", "####B", "..E.."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" }, "l": { "k": "levier", "c": "a" } }, "r": [1, 17, "11423x3.|23221x3.2233"] },
  { "t": 27, "e": 2, "map": [".b.S.", ".a...", "A####", ".....", "....#", "B####", "....E"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 17, "4233440|23x3.2x5.1x4."] },
  { "t": 25, "e": 2, "map": ["a..b.", ".....", ".S...", "####A", ".....", "##B##", "E...."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 17, "00341x3.|1x3.22332233"] },
  { "t": 27, "e": 2, "map": [".b..S.", ".p....", "......", "#####A", "......", "B#####", "E....."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" }, "p": { "k": "plaque", "c": "a", "tps": 9 } }, "r": [1, 17, "23x3.4x6.0|412x4.3x5.22"] },
  { "t": 26, "e": 2, "map": ["a.....", "..bS..", "##A###", "......", "##B###", ".E.*.."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 15, "03x3.112|4x3.3242x3.133"] },
  { "t": 27, "e": 2, "map": ["S#...", "....l", "#....", "##A##", ".....", "#B###", "....E"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "a", "inv": 1 }, "l": { "k": "levier", "c": "a" } }, "r": [1, 19, "21x4.402|42112x3.3221x3."] },
  { "t": 26, "e": 2, "map": ["a...b#", "...S..", "#A####", "......", "##B###", "E....."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 17, "03x3.1x4.|443324212233"] },
  { "t": 28, "e": 2, "map": ["...S.", ".a...", "####A", "...q.", "#B###", ".....", "..E.."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "a", "inv": 1 }, "q": { "k": "levier", "c": "a" } }, "r": [1, 17, "2334x6.0|412x3.313x3.2212"] },
  { "t": 27, "e": 2, "map": ["....aS", ".....b", "#A####", "......", "####B#", "......", ".....E"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 17, "4x4.34x3.12|23x4.221x3.2212"] },
  { "t": 27, "e": 2, "map": ["....Sa", "......", ".b....", "####A#", "......", "###B##", "E....."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 17, "41223x4.|2x3.4x3.23223x3."] },
  { "t": 26, "e": 2, "map": ["a..b..", "...S..", "#####A", "......", "####B#", ".E...."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 17, "03x3.1x3.|4411223223x3."] },
  { "t": 28, "e": 2, "map": [".##.S", ".a.b.", "####A", ".....", "#B###", ".....", "..#E."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 17, "23x3.4x3.11|4x3.2x3.3x3.22112"] },
  { "t": 26, "e": 2, "map": ["S.b..#", "#.#.a.", "#A####", "......", "####B#", "....E."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 17, "1x4.244033|4x3.12x3.1x3.22"] },
  { "t": 25, "e": 2, "map": ["...b..", "..#...", ".aS...", "#####A", ".#....", "###B##", ".....E"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 16, "4430011|1x3.22332211"] },
  { "t": 26, "e": 2, "map": ["....S.", "..lb..", "......", "###A##", "......", "#B####", "....E."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" }, "l": { "k": "levier", "c": "a" } }, "r": [1, 16, "2334x3.1|2232233221x3."] },
  { "t": 25, "e": 2, "map": ["....a", "b...S", "#A###", ".....", "###B#", ".....", "...E."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 16, "44023x4.|3x3.242112x3."] },
  { "t": 28, "e": 2, "map": [".S....", "..l.b.", ".#####", "......", "......", "#####B", "...E.."], "d": { "B": { "k": "porte", "c": "b" }, "l": { "k": "levier", "c": "a" } }, "r": [1, 18, "4x6.1x3.2|23221x5.2x3.33"] },
  { "t": 26, "e": 2, "map": ["..b.S", ".a...", "###A#", ".....", ".....", "####B", "..E.."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 16, "23x3.4401|44232212x3.33"] },
  { "t": 26, "e": 2, "map": ["##S...", "....p.", "####.#", "..b...", "#####B", "......", "...E.."], "d": { "B": { "k": "porte", "c": "b" }, "p": { "k": "plaque", "c": "a", "tps": 5 } }, "r": [1, 18, "112x3.33|4112x3.12x3.33"] },
  { "t": 25, "e": 2, "map": ["....a.", "b.S...", "###A##", "......", "#B####", "#.E..."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 16, "01123x4.|44124233221"] },
  { "t": 25, "e": 2, "map": ["Sb..#", "#..a.", "#A###", "...##", "B####", "..E.#"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 16, "1x3.2033|4412x3.32211"] },
  { "t": 28, "e": 2, "map": ["#.#..a", "...Sb#", "###A##", "......", "B#####", "....E#"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 16, "0114x3.32|4x3.223x3.221x4."] },
  { "t": 26, "e": 2, "map": ["#l....", "b.S...", "A#####", "......", "......", "###B##", ".#...E"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" }, "l": { "k": "levier", "c": "a" } }, "r": [1, 16, "034x4.23|33221x3.2x3.11"] },
  { "t": 26, "e": 2, "map": ["...b..", "..S.a.", "A#####", "..#...", "......", "####B#", "...#.E"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 16, "114x5.03|3322121x3.221"] },
  { "t": 26, "e": 2, "map": ["bl....", "....#.", ".....S", "##.###", "......", "#B####", "#...E."], "d": { "B": { "k": "porte", "c": "b" }, "l": { "k": "levier", "c": "a" } }, "r": [1, 18, "003x5.|43x3.223221x3."] },
  { "t": 26, "e": 2, "map": ["b.#.a", ".S...", "##A##", "...#.", ".....", "##B##", "..E#."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 16, "110123x3.03|4x3.124x3.2x4."] },
  { "t": 27, "e": 2, "map": ["......", ".a....", "....S.", "A#####", "......", "##B###", ".....E"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "a", "inv": 1 } }, "r": [1, 18, "03x3.4x3.0|3x4.2211221x3."] },
  { "t": 25, "e": 2, "map": ["..bS.", "a....", "##A##", ".....", ".....", "####B", "....E"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 16, "23x3.44011|442322112x3."] },
  { "t": 25, "e": 2, "map": ["....b", ".a#S.", "####A", ".....", "#B###", "#E..."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 16, "0332401x3.|4x3.1223x3.22"] },
  { "t": 29, "e": 2, "map": [".S...#", ".....a", "##A###", ".....#", "B#####", "......", "...E.."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "a", "inv": 1 } }, "r": [1, 18, "1x3.214x3.3|4x3.12x3.33221x3.2"] },
  { "t": 25, "e": 2, "map": [".S..b", ".a...", "####A", ".....", "##B##", ".E.##"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 16, "4x3.201x3.|1x3.2x3.33223"] },
  { "t": 27, "e": 2, "map": ["abS..#", ".#....", "#####A", "......", "#B####", "......", ".E...#"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 16, "44334x5.1|1121223x4.2x3."] },
  { "t": 28, "e": 2, "map": ["...a..", "..Sb..", "###A##", "......", "#####B", "......", "E....."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 16, "014x3.2|4122112x3.3x5."] },
  { "t": 27, "e": 2, "map": ["......", "S..a..", "......", "#####A", "#.....", "##B###", "..E..#"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "a", "inv": 1 } }, "r": [1, 17, "4x3.1x3.4x4.0|1x5.2x3.3x3.22"] },
  { "t": 26, "e": 2, "map": ["a....", ".S...", "####A", ".....", "....q", "####B", "..E.."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "a", "inv": 1 }, "q": { "k": "levier", "c": "a" } }, "r": [1, 15, "4034x4.1|1x3.2x3.02x3.33"] },
  { "t": 27, "e": 2, "map": ["...S..", "...l.b", "......", ".#####", "......", "B#####", ".....E"], "d": { "B": { "k": "porte", "c": "b" }, "l": { "k": "levier", "c": "a" } }, "r": [1, 17, "4x4.112|223x3.2x4.1x5."] },
  { "t": 27, "e": 2, "map": [".....", "ao..S", "###A#", ".....", "##B##", ".....", ".E..."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "a", "inv": 1 } }, "r": [1, 15, "03x4.2440|4x5.32232x3.3"] },
  { "t": 26, "e": 2, "map": ["...pS", "b....", "####.", ".....", "#B###", ".....", "....E"], "d": { "B": { "k": "porte", "c": "b" }, "p": { "k": "plaque", "c": "a", "tps": 8 } }, "r": [1, 17, "423x4.|2x3.3x3.221x3.2"] },
  { "t": 24, "e": 2, "map": ["S..p.", ".....", "###.#", ".##..", "..b..", "###B#", "#..E."], "d": { "B": { "k": "porte", "c": "b" }, "p": { "k": "plaque", "c": "a", "tps": 5 } }, "r": [1, 17, "1x3.2x4.3|41x3.2x6."] },
  { "t": 28, "e": 2, "map": [".b..S", "...l#", "#.###", ".....", ".....", "####B", "..E.."], "d": { "B": { "k": "porte", "c": "b" }, "l": { "k": "levier", "c": "a" } }, "r": [1, 17, "4x7.3x3.|3233221x3.2x3.33"] },
  { "t": 24, "e": 2, "map": ["....S", ".p...", "#.###", "..b..", ".....", "B####", "E...."], "d": { "B": { "k": "porte", "c": "b" }, "p": { "k": "plaque", "c": "a", "tps": 7 } }, "r": [1, 17, "423x3.221|23x3.2x3.322"] },
  { "t": 24, "e": 2, "map": [".a#..", "..S..", "....b", "####A", ".....", "###B#", "...E."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 15, "43021x3.2|1122442322"] },
  { "t": 24, "e": 2, "map": ["a...S", "..b..", "###A#", ".....", "##B##", "...E."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 15, "3x4.112|4423223221"] },
  { "t": 26, "e": 2, "map": ["b....", ".l..S", "####.", ".....", "B####", "....E"], "d": { "B": { "k": "porte", "c": "b" }, "l": { "k": "levier", "c": "a" } }, "r": [1, 17, "403x4.|223x4.221x4."] },
  { "t": 26, "e": 2, "map": [".....", "S#..a", "##A##", ".....", "#B###", "..E.."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "a", "inv": 1 } }, "r": [1, 17, "01x4.2440|440112x3.3221"] },
  { "t": 24, "e": 2, "map": [".*..#", "Sa##.", "..b..", ".####", ".....", "####B", "...E."], "d": { "B": { "k": "porte", "c": "b" } }, "r": [1, 15, "4401221|2x3.1x4.223"] },
  { "t": 25, "e": 2, "map": ["..S.ba", ".#....", ".....#", "#A####", "..#...", "B#####", "...E.."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 15, "1x3.443|223223221x3."] },
  { "t": 25, "e": 2, "map": ["...S.", "..#.a", ".b...", "####A", ".....", "####B", ".#E.."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 15, "41223x3.|12x3.442x3.33"] },
  { "t": 25, "e": 2, "map": ["p....", "#.bS#", "##A##", ".#...", ".....", "B####", "E#..."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" }, "p": { "k": "plaque", "c": "a", "tps": 9 } }, "r": [1, 15, "03x3.44112|4x3.32x3.3322"] },
  { "t": 25, "e": 2, "map": [".S...b", "....a.", "......", "#A####", "......", "##B###", "E....."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 15, "1x3.2401|442x4.12233"] },
  { "t": 25, "e": 2, "map": [".S....", "..#..a", "......", "#####A", ".#....", "####B#", "....E."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "a", "inv": 1 } }, "r": [1, 17, "41x4.2440|1x4.2x4.322"] },
  { "t": 26, "e": 2, "map": [".....a", "S.....", "......", "###A##", "......", "####B#", ".....E"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "a", "inv": 1 } }, "r": [1, 17, "01x5.442|441x3.2x3.1221"] },
  { "t": 25, "e": 2, "map": ["a.#S#", "...b.", "##A##", "....#", "##B##", "#.E.#"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "b" } }, "r": [1, 15, "233031211|4x3.232442x3."] },
  { "t": 25, "e": 2, "map": ["S.....", "#.....", "...a..", "A#####", "......", "#B####", "E....#"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "a", "inv": 1 } }, "r": [1, 16, "1x3.22440|41223221223"] },
  { "t": 27, "e": 2, "map": ["......", "..b...", "..a.S#", ".#####", "......", "###B##", ".....E"], "d": { "B": { "k": "porte", "c": "b" } }, "r": [1, 16, "4x6.033|3x4.221x3.2211"] },
  { "t": 27, "e": 2, "map": ["S..b.", ".p...", "##.##", ".....", "#....", "####B", ".E..."], "d": { "B": { "k": "porte", "c": "b" }, "p": { "k": "plaque", "c": "a", "tps": 9 } }, "r": [1, 16, "4x5.1x3.|112x3.112x3.3x3."] },
  { "t": 26, "e": 2, "map": ["....S", "a....", "#....", "###R#", ".....", "#B###", "..E.."], "d": { "B": { "k": "porte", "c": "a", "inv": 1 }, "R": { "k": "porte", "c": "a", "ry": [6, 3, 3] } }, "r": [1, 16, "23x4.4x3.0|442232233221"] },
  { "t": 24, "e": 2, "map": ["......", "...a.S", "b.....", "###.##", "......", "#####B", "....E."], "d": { "B": { "k": "porte", "c": "b" } }, "r": [1, 16, "423x5.|2332211223"] },
  { "t": 27, "e": 2, "map": ["..#..", "#a.S.", "...#.", "####A", ".....", "B####", "...E."], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "a", "inv": 1 } }, "r": [1, 16, "334x5.0|12x3.3x4.221x3."] },
  { "t": 26, "e": 2, "map": ["S....", "....#", "#..a.", "##A##", "...*.", "E...."], "d": { "A": { "k": "porte", "c": "a" } }, "r": [1, 16, "1x3.22|4112x4.123x3."] },
  { "t": 27, "e": 2, "map": ["b.aS.", "#..##", ".#...", "###.#", ".....", "####B", "E...."], "d": { "B": { "k": "porte", "c": "b" } }, "r": [1, 16, "4x4.3x3.|3221221223x4."] },
  { "t": 28, "e": 2, "map": ["....a#", "S.#...", "#R####", "...#..", "B#####", "....E."], "d": { "B": { "k": "porte", "c": "a", "inv": 1 }, "R": { "k": "porte", "c": "a", "ry": [6, 3, 1] } }, "r": [1, 16, "01x4.442|4x4.1223221x4."] },
  { "t": 25, "e": 2, "map": ["S..a..", "....b.", ".#####", "......", "####B#", ".....#", "...E.."], "d": { "B": { "k": "porte", "c": "b" } }, "r": [1, 16, "441x4.2|2x3.1x4.2x3.3"] },
  { "t": 26, "e": 2, "map": ["ba...", "...S.", ".....", ".####", ".....", "##B##", "....E"], "d": { "B": { "k": "porte", "c": "b" } }, "r": [1, 16, "4x4.03x3.|23x3.22112211"] },
  { "t": 27, "e": 2, "map": ["..S...", "...a..", "......", "##A###", "......", "B#####", ".....E"], "d": { "A": { "k": "porte", "c": "a" }, "B": { "k": "porte", "c": "a", "inv": 1 } }, "r": [1, 16, "124x3.0|2x4.33221x5."] }
];

// src/jours.js
var jourActuel = (ms = Date.now()) => Math.floor((ms + 36e5) / 864e5);
var FL = { "<": ">", ">": "<" };
var DX_ = [0, 3, 2, 1];
function miroir(L) {
  return { ...L, map: L.map.map((r) => [...r].reverse().map((c) => FL[c] || c).join("")), r: [L.r[0], L.r[1], code(decode(L.r[2]).map((b) => b.map((a) => a < 4 ? DX_[a] : a)))] };
}
function salleDuJour(j) {
  const n = RESERVE.length, tour = Math.floor(j / n), i = (j * 7 + tour * 3) % n;
  let L = RESERVE[n % 7 ? i : j % n];
  if (tour % 2) L = miroir(L);
  return { L: { ...L, id: "jour" }, m: (j * 3 + 1) % 9 };
}

// src/saine.js
var R = { mur: {}, sol: { h: [0, 1], dep: [1], caisse: [1], cristal: [1] }, sortie: { h: [0, 1] }, plaque: { c: 1, n: [1, 2, 3, 4, 5], tps: [0, 4, 8, 12], h: [0, 1] }, levier: { c: 1 }, porte: { c: 1, inv: [0, 1], ry: 2 }, pont: { c: 1, inv: [0, 1], ry: 2 }, asc: { c: 1, inv: [0, 1] }, fleche: { d: [0, 1, 2, 3] }, tele: { p: ["x", "y"] }, laser: { d: [0, 1, 2, 3] }, recep: { c: 1 }, miroir: { m: [0, 1] }, present: {}, passe: {}, silence: {}, fragile: {}, fosse: {}, ordre: { c: 1, i: [1, 2, 3, 4] }, duo: { c: 1, w: [1] } };
var ent = (x, a, b) => Number.isInteger(x) && x >= a && x <= b;
function saine(L) {
  if (!L || typeof L !== "object" || JSON.stringify(L).length > 6e3 || !ent(L.t, 15, 140) || !ent(L.e, 0, 5) || !Array.isArray(L.map) || !ent(L.map.length, 1, 9)) return false;
  const W = L.map[0]?.length;
  if (!ent(W, 1, 8) || L.map.some((r) => typeof r !== "string" || r.length !== W)) return false;
  if (!L.d || typeof L.d !== "object") return false;
  const u = L.map.join(""), cpt = {};
  for (const c of u) {
    if (c === " ") continue;
    const o = L.d[c];
    if (!Object.hasOwn(L.d, c) || !o || !Object.hasOwn(R, o.k)) return false;
    cpt[o.k] = (cpt[o.k] || 0) + 1;
    if (o.dep) cpt.dep = (cpt.dep || 0) + 1;
    if (o.k === "tele") cpt[o.p] = (cpt[o.p] || 0) + 1;
  }
  for (const c in L.d) {
    const o = L.d[c], r = R[o.k];
    if (c.length !== 1 || !r) return false;
    for (const k in o) {
      if (k === "k") continue;
      const v = r[k];
      if (v === void 0) return false;
      if (v === 1 ? !/^[a-dfgh]$/.test(o[k]) : v === 2 ? !(Array.isArray(o[k]) && o[k].length === 3 && [4, 6, 8].includes(o[k][0]) && ent(o[k][1], 1, 4) && ent(o[k][2], 0, 7)) : !v.includes(o[k])) return false;
    }
    if (["plaque", "levier", "recep", "ordre", "duo", "asc"].includes(o.k) && !o.c || ["porte", "pont"].includes(o.k) && !o.c === !o.ry) return false;
  }
  if (cpt.dep !== 1 || !cpt.sortie || cpt.x && cpt.x !== 2 || cpt.y && cpt.y !== 2) return false;
  if (L.gd && (!Array.isArray(L.gd) || L.gd.length > 4 || L.gd.some((g) => !ent(g.x, 0, W - 1) || !ent(g.y, 0, L.map.length - 1) || !ent(g.d, 0, 3) || Object.keys(g).length !== 3))) return false;
  if (L.mv && (!Array.isArray(L.mv) || L.mv.length > 4 || L.mv.some((m) => Object.keys(m).some((k) => !"pkb".includes(k)) || m.k !== 1 || m.b !== 4 || !Array.isArray(m.p) || !ent(m.p.length, 2, 9) || m.p.some((q) => !Array.isArray(q) || !ent(q[0], 0, W - 1) || !ent(q[1], 0, L.map.length - 1))))) return false;
  if (Object.keys(L).some((k) => !["t", "e", "map", "d", "gd", "mv"].includes(k))) return false;
  return true;
}

// serveur/echo-jeu/source.js
var U = Deno.env.get("SUPABASE_URL");
var S = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
var H = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info", "Access-Control-Allow-Methods": "POST, OPTIONS", "Content-Type": "application/json" };
var rep = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: H });
var sql = async (n, p) => {
  const r = await fetch(`${U}/rest/v1/rpc/echo_${n}`, { method: "POST", headers: { apikey: S, Authorization: "Bearer " + S, "Content-Type": "application/json" }, body: JSON.stringify(p) });
  if (!r.ok) throw Error(await r.text());
  return r.json();
};
Deno.serve(async (q) => {
  if (q.method === "OPTIONS") return new Response("ok", { headers: H });
  if (q.method !== "POST") return rep({ erreur: "methode" }, 405);
  try {
    const x = await q.text();
    if (x.length > 12e3) return rep({ erreur: "taille" });
    const p = JSON.parse(x), code2 = String(p.code || "").slice(0, 20), b = String(p.boucles || "");
    if (b.length > 2500 || !/^[0-4x.|0-9]+$/.test(b)) return rep({ erreur: "partie" });
    const bs = decode(b);
    if (bs.length > 6 || bs.some((r) => r.length > 200)) return rep({ erreur: "partie" });
    if (p.a === "jour") {
      const j = jourActuel();
      if (p.jour !== j && !(p.jour === j - 1 && jourActuel(Date.now() - 72e5) === j - 1)) return rep({ erreur: "jour" });
      const v = verifie(salleDuJour(p.jour).L, bs);
      if (!v.ok) return rep({ erreur: "partie" });
      const t = Math.max(Math.ceil(v.pas * 0.2), Math.min(86400, Math.round(+p.temps) || 86400));
      return rep(await sql("note_jour", { p_code: code2, p_jour: p.jour, p_echos: v.echos, p_actions: v.actions, p_temps: t }));
    }
    if (p.a === "publie") {
      const L = p.niveau, n = p.nom;
      if (!saine(L) || !Array.isArray(n) || n.length !== 2 || n.some((i) => !Number.isInteger(i) || i < 0 || i > 15)) return rep({ erreur: "niveau" });
      compiler({ ...L, id: "x" });
      if (!verifie({ ...L, id: "x" }, bs).ok) return rep({ erreur: "partie" });
      return rep(await sql("publie", { p_code: code2, p_a: n[0], p_b: n[1], p_niveau: L }));
    }
    if (p.a === "reussi") {
      const r = await sql("niveau", { p_id: p.id | 0, p_code: "" });
      if (!r || !verifie({ ...r.niveau, id: "x" }, bs).ok) return rep({ erreur: "partie" });
      return rep(await sql("reussi", { p_code: code2, p_id: p.id | 0 }));
    }
    return rep({ erreur: "action" });
  } catch (e) {
    console.error(String(e).slice(0, 300));
    return rep({ erreur: "refus" });
  }
});
