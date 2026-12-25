// Every frame is a pure function of time. Coordinates are 540 x 960, drawn at 2x.
const cv = document.querySelector("canvas"), c = cv.getContext("2d");
const TAU = Math.PI * 2, clamp = x => x < 0 ? 0 : x > 1 ? 1 : x, ease = x => 1 - (1 - clamp(x)) ** 3, io = x => (x = clamp(x), x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
const K = (t, a, d) => ease((t - a) / d), IO = (t, a, d) => io((t - a) / d), mix = (a, b, x) => a + (b - a) * x;
const pop = (t, a, d = .35) => { const x = clamp((t - a) / d); return x <= 0 ? 0 : 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2; };
const F = (d, col) => { c.fillStyle = col; c.fill(typeof d === "string" ? new Path2D(d) : d); };
const S = (d, col, w = 4, dash) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = "round"; c.setLineDash(dash || []); c.stroke(new Path2D(d)); c.setLineDash([]); };
const O = (x, y, r, col, ry) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.max(0, r), Math.max(0, ry ?? r), 0, 0, TAU); c.fill(); };
const R = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
const at = (x, y, s, fn, rot = 0, a = 1) => { if (a <= 0 || s === 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.globalAlpha *= a; fn(); c.restore(); };
const T = (s, x, y, size, col, w = 800, al = "center", str = "condensed") => { c.font = `${w} ${size}px ${str === "condensed" ? "AnekC" : "Anek"}`; c.textAlign = al; c.textBaseline = "alphabetic"; c.fillStyle = col; c.fillText(s, x, y); };
const lg = (y0, y1, ...cols) => { const g = c.createLinearGradient(0, y0, 0, y1); cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k)); return g; };
let D, L; // timing data

/* ---- words on screen ---- */
const MAXC = 32;
function chunksOf(l) { // split into sentences, then each long sentence into even pieces
  if (l.ch) return l.ch; const tk = l.toks || l.x.split(" ").map(w => [w, w.length]), tot = tk.reduce((a, k) => a + k[1] + 1, 0); let pos = 0; const sen = [[]]; l.ch = [];
  tk.forEach(([w, n]) => { const s = l.s + pos / tot * (l.e - l.s); pos += n + 1; sen[sen.length - 1].push({ w, s, e: l.s + pos / tot * (l.e - l.s) }); if (/[.?!:]$/.test(w)) sen.push([]); });
  for (const q of sen) { if (!q.length) continue; const len = q.reduce((a, w) => a + w.w.length + 1, 0), n = Math.ceil(len / MAXC); let cur = [], acc = 0, done = 0;
    q.forEach((w, i) => { cur.push(w); acc += w.w.length + 1; const nx = q[i + 1]; if (!nx || (done < n - 1 && acc + nx.w.length / 2 >= len * (done + 1) / n)) { l.ch.push({ w: cur, s: cur[0].s, e: w.e }); cur = []; done++; } }); }
  return l.ch;
}
function wrap(words, size, max) { const a = wrap0(words, size, max); if (a.length < 2) return a; let lo = max * .4, hi = max; for (let i = 0; i < 9; i++) { const m = (lo + hi) / 2; wrap0(words, size, m).length > a.length ? lo = m : hi = m; } return wrap0(words, size, hi); }
function wrap0(words, size, max, weight = 800) { c.font = `${weight} ${size}px AnekC`; const sp = c.measureText(" ").width; const lines = [[]]; let x = 0;
  for (const w of words) { const m = c.measureText(w.w).width; if (x && x + sp + m > max) { lines.push([]); x = 0; } if (x) x += sp; lines[lines.length - 1].push({ ...w, x, m }); x += m; lines[lines.length - 1].wd = x; } return lines; }
function captions(t, y, o) {
  const i = L.findIndex((l, k) => t >= l.s - .08 && t < (L[k + 1]?.s ?? 1e9) - .08); if (i < 0) return; const ch = chunksOf(L[i]); let n = 0; while (n + 1 < ch.length && t >= ch[n + 1].s - .06) n++;
  if (t > L[i].e + (o.hold ?? .9)) return; const lines = wrap(ch[n].w, o.size || 54, o.max || 450), lh = (o.size || 54) * 1.0, p = pop(t, ch[n].s - .08, .2);
  at(270, y, .92 + .08 * p, () => lines.forEach((ln, k) => { const yy = (k - (lines.length - 1) / 2) * (lh + (o.box ? 8 : 0)), x0 = -ln.wd / 2;
    if (o.box) R(x0 - 14, yy - lh * .77, ln.wd + 28, lh * 1.06, o.box);
    ln.forEach(w => T(w.w, x0 + w.x, yy, o.size || 54, t >= w.s - .04 && t < w.e ? o.hot : o.col, 800, "left")); }));
}
const env = t => D.env[Math.round(t * 30)] ?? 0;
const say = who => t => { const l = L.find(l => l.who === who && t >= l.s && t <= l.e); if (!l) return { o: 0, r: 0 }; const ch = l.x[Math.floor((t - l.s) / (l.e - l.s) * l.x.length)]?.toLowerCase() || " ", a = (env(t - .033) + env(t) + env(t + .033)) / 3;
  return { o: a * (/[mbp ,.]/.test(ch) ? .25 : /[a]/.test(ch) ? 1.1 : /[eiy]/.test(ch) ? .7 : .85), r: /[ouw]/.test(ch) ? 1 : 0 }; };

/* ---- the bomber, seen from above, nose up, about 420 wide ---- */
const BODY = "M0 -152 C15 -152 21 -130 21 -100 L21 60 C19 108 11 138 6 152 L-6 152 C-11 138 -19 108 -21 60 L-21 -100 C-21 -130 -15 -152 0 -152 Z";
const WING = s => `M0 -62 L${s * 200} -20 C${s * 214} -16 ${s * 214} 8 ${s * 202} 11 L0 38 Z`, TAIL = s => `M0 112 L${s * 72} 128 C${s * 80} 131 ${s * 80} 146 ${s * 72} 149 L0 146 Z`;
const ENG = [-136, -74, 74, 136], ey = x => -58 + Math.abs(x) * .2;
const HOLES = [[-176, -8], [-104, 4], [-166, 4], [172, -6], [106, 6], [40, -14], [-42, -18], [186, 0], [-4, 34], [8, 78], [-7, 100], [-48, 136], [54, 140], [30, 136], [5, 2], [-112, -14], [-34, 14], [109, -16]];
function bomber(o = {}) {
  const b = o.body || "#08343a", sh = o.shade || "#052328", li = o.light || "#1c5057";
  if (o.ghost) { const g = o.ghost; for (const s of [-1, 1]) { S(WING(s).replace("M0 -62", `M${s * 21} -58`).replace("L0 38 Z", `L${s * 21} 36`), g, o.w || 5, [11, 11]); S(TAIL(s).replace("M0 112", `M${s * 13} 114`).replace("L0 146 Z", `L${s * 8} 146`), g, o.w || 5, [11, 11]); } S(BODY, g, o.w || 5, [11, 11]); }
  else {
    for (const s of [-1, 1]) { F(WING(s), b); F(TAIL(s), b); F(`M${s * 21} 8 L${s * 207} 0 C${s * 210} 6 ${s * 207} 10 ${s * 202} 11 L${s * 21} 36 Z`, sh); }
    for (const x of ENG) at(x, ey(x), 1, () => { F("M-13 -14 C-13 -26 13 -26 13 -14 L11 40 L-11 40 Z", o.eng || li); F("M2 -23 C10 -22 13 -19 13 -14 L11 40 L3 40 Z", o.eng ? o.engSh || sh : b); if (o.prop != null) { c.globalAlpha *= .55; O(0, -26, 27 * Math.abs(Math.cos(o.prop + x)) + 4, li, 3.4); c.globalAlpha /= .55; } O(0, -25, 4.5, b); });
    F(BODY, b); F("M4 -151 C16 -148 21 -128 21 -100 L21 60 C19 108 11 138 6 152 L3 152 Z", sh); F("M-11 -116 C-9 -132 9 -132 11 -116 L10 -96 L-10 -96 Z", o.glass || "#9adbd3"); S("M0 -128 V-96", b, 2.5); F("M-3.5 92 H3.5 V152 H-3.5 Z", li);
  }
  (o.holes || []).forEach(([i, a]) => { const [x, y] = HOLES[i]; O(x, y, 8.5 * a, o.hole || "#fff"); });
  if (o.engHit) for (const x of o.engHit) at(x, ey(x) + 4, 1, () => { F("M0 -20 L5 -7 L19 -9 L8 1 L15 14 L1 8 L-9 18 L-7 4 L-20 -1 L-7 -6 Z", o.hit || "#b02560"); });
  if (o.plates) for (const x of ENG) at(x, ey(x) + 6, o.plates, () => plate(o.pc || "#b02560", o.pl || "#fff"));
}
const plate = (col, li) => { F("M0 -27 L23 -19 V3 C23 18 11 27 0 33 C-11 27 -23 18 -23 3 V-19 Z", col); S("M0 -19 L16 -13.5 V3 C16 13 8 20 0 24.5 C-8 20 -16 13 -16 3 V-13.5 Z", li, 3); };
const cloud = (x, y, s, col) => at(x, y, s, () => { O(0, 0, 60, col, 18); O(-26, -10, 28, col, 20); O(16, -16, 36, col, 26); });
const person = (col, o = {}) => { F("M-34 74 C-36 22 -24 8 0 8 C24 8 36 22 34 74 Z", col); O(0, -22, 23, col); if (o.phones) { S("M-25 -20 C-25 -56 25 -56 25 -20", o.phones, 5); R(-31, -26, 10, 18, o.phones); R(21, -26, 10, 18, o.phones); } };
const mark = (col, y = 900) => T("Gyan Scroll", 270, y, 30, col);

/* ================= 1. Reel-style video ================= */
function v1(t) {
  const paper = "#9adbd3", ink = "#08343a", red = "#b02560", l = L;
  const yellow = IO(t, l[7].s - .35, .5); R(0, 0, 540, 960, paper);
  if (yellow < 1) {
    const fly = t < l[3].s ? 1 : 0; for (let i = 0; i < 7; i++) { const y = ((i * 173 + t * (90 + i * 13)) % 1150) - 90; cloud((i * 211) % 560, y, .8 + (i % 3) * .35, "#b4e5df"); }
    const zoom = IO(t, l[3].s - .1, .8) - IO(t, l[5].s - .25, .6), bigA = 1 - zoom, px = 270, py = 380;
    if (bigA > .02) {
      const s = mix(.33, 1.18, bigA), inn = K(t, .05, 1.1), bob = Math.sin(t * 2.1) * 5, x = mix(270 - 170, px, bigA), y = mix(560, mix(1150, py, inn), bigA) + bob * bigA;
      const h0 = chunksOf(l[0])[1].s, hs = HOLES.map((_, i) => [i, pop(t, h0 + i * .06, .22)]), eng = t > l[5].s;
      at(x, y, s, () => bomber({ hole: paper, holes: hs, prop: t * 40, plates: eng ? pop(t, l[5].s + .55, .3) : 0, eng: null, pc: red }), Math.sin(t * 1.3) * .02, zoom > .55 ? 0 : 1);
      // the one shield: wanders, waits, then lands on the holes
      const a = l[1].s + .9, b = l[2].s + .95; if (t > a && t < l[3].s + .3) { const spots = [[-120, 250], [20, 470], [410, 330], [270, 380], [430, 520]]; let sx, sy;
        if (t < b) { const u = (t - a) / .62, i = Math.min(3, Math.floor(u)), f = io(u - i), A = [[60, 170], [452, 372], [270, 508], [104, 372], [270, 205]][i], B = [[452, 372], [270, 508], [104, 372], [270, 205]][Math.min(3, i)]; sx = mix(A[0], B[0], u > 4 ? 1 : f); sy = mix(A[1], B[1], u > 4 ? 1 : f); at(sx, sy + Math.sin(t * 7) * 4, 1.6 * pop(t, a, .3), () => plate(ink, "#fff"));
          const q0 = l[1].e, q = clamp((t - q0) / (l[2].s - q0)); if (t > q0) { c.strokeStyle = ink; c.lineWidth = 9; c.lineCap = "butt"; c.beginPath(); c.arc(sx, sy + 3, 62, -TAU / 4, -TAU / 4 + TAU * (1 - q)); c.stroke(); } }
        else { const f = K(t, b, .3), off = IO(t, l[3].s - .1, .4) * 700; for (const X of [86, 454]) at(mix(270, X, f), mix(205, 378, f) + off, 1.7, () => plate(ink, "#fff"), off / 500); } }
    }
    if (zoom > .02) { const ret = [0, 2, 3, 5, 7, 8, 10], hit = { 1: [-74], 4: [74, 136], 6: [-136], 9: [74], 11: [-74, -136] };
      for (let i = 0; i < 12; i++) { const X = 100 + (i % 3) * 170, Y = 130 + Math.floor(i / 3) * 142, r = ret.includes(i), A = zoom * K(t, l[3].s + .1 + i * .05, .35), hh = HOLES.map((_, j) => [j, (j * 7 + i * 5) % 11 < 4 ? 1.5 : 0]);
        if (r) at(X, Y, .36, () => bomber({ holes: hh, hole: paper, prop: t * 40 }), 0, A); else { const g = l[4].s + .5 + i * .06, on = K(t, g, .35), drop = clamp((t - g - 1.2) / 2.2); at(X, Y, .36, () => bomber({ ghost: ink, w: 9 }), 0, A); at(X, Y + drop * 46, .36 * (1 - drop * .22), () => bomber({ body: red, shade: "#861a48", light: "#d3568a", glass: "#f3c1d6", engHit: hit[i], hit: "#fff" }), drop * .5, on * zoom * (1 - drop * .82)); } } }
    const w = K(t, l[6].s + .2, .4) * (1 - K(t, l[7].s - .4, .3)); if (w > 0) { at(270, 380, 1.18, () => 0); at(270, 108, 1, () => { T("Abraham Wald", 0, 0, 56, ink); T("1943", 0, 44, 38, red); }, 0, w); }
    captions(t, 742, { col: ink, hot: red });
  }
  if (yellow > 0) {
    const Y = "#ffc93c", I = "#33210a", P = "#c42d17"; c.save(); c.beginPath(); c.rect(0, 960 * (1 - yellow), 540, 960); c.clip(); R(0, 0, 540, 960, Y);
    const z = IO(t, l[9].s - .1, 1.1), end = IO(t, l[10].s - .1, .6), s = mix(3.1, .62, z), cx = 270, cy = mix(400, 352, z), g = 76 / .62;
    at(cx, cy, s, () => { c.fillStyle = "#ffe08a"; c.beginPath(); c.moveTo(-18, -190); c.lineTo(18, -190); c.lineTo(62, 82); c.lineTo(-62, 82); c.fill(); O(0, 80, 62, "#ffe08a", 12);
      if (z > .02) for (let r = -4; r <= 3; r++) for (let q = -3; q <= 3; q++) if ((r || q) && !(end > .5 && r > 0 && r < 3)) { const dd = Math.hypot(r, q); at(q * g, r * g * 1.04, .92, () => end > .5 ? (S("M-34 74 C-36 22 -24 8 0 8 C24 8 36 22 34 74 Z", I, 5, [9, 9]), S("M23 -22 A23 23 0 1 1 22.9 -23", I, 5, [9, 9])) : person("#c08a1f"), 0, K(t, l[9].s + dd * .13, .4) * (end > .5 ? .8 : 1)); }
      person(P, { phones: I }); O(-8, -24, 2.6, "#fff"); O(8, -24, 2.6, "#fff"); const m = say("n")(t); if (t < l[9].s) O(0, -13, 5, "#fff", 1.5 + 3 * Math.abs(Math.sin(t * 9)));
      if (z < .9) at(0, 0, 1, () => { S("M56 76 V12 L43 -2", I, 4.5); at(40, -5, 1, () => { F("M-7 -12 H7 V8 C7 14 -7 14 -7 8 Z", I); }, -.7); }, 0, 1 - z); });
    const coin = l[7].s + 1.9; if (z < .3) for (let i = 0; i < 9; i++) { const a = coin + i * .07, d = t - a; if (d > 0 && d < 1.6) { const X = 270 + (i - 4) * 58, Yy = 60 + 640 * d * d * .55; at(X, Yy, 1, () => { O(0, 0, 25, I); O(0, 0, 20, "#fff3c4"); T("₹", 0, 10, 29, I); }, Math.sin(d * 3 + i) * .5); } }
    if (end > 0) at(270, 498, 1, () => { T("Survivorship bias", 0, -18, 64, I); T("You only hear from the ones who made it.", 0, 28, 27, I, 650, "center", "normal"); }, 0, K(t, l[10].s + .8, .4));
    if (z > 0 && z < 1) { R(0, 668, 540, 292, Y); } captions(t, 742, { col: I, hot: P, hold: 3 }); if (t > l[10].e) at(0, 0, 1, () => mark(I, 822), 0, K(t, l[10].e, .4)); c.restore();
  }
}

/* ================= 2. Characters and a story ================= */
const ART2 = { sky: ["#3d2a5c", "#a8486a", "#f59a5b"], ink: "#23183a" };
const front = (col, li) => { F("M-210 4 L-24 -10 H24 L210 4 L24 12 H-24 Z", col); for (const x of [-120, -66, 66, 120]) { O(x, 6, 13, col); O(x, 6, 5, li); } O(0, 0, 28, col); F("M-15 -10 C-11 -22 11 -22 15 -10 L12 -2 H-12 Z", li); F("M-4 -28 L0 -66 L4 -28 Z", col); F("M-52 -36 H52 V-30 H-52 Z", col); };
function eyes(x, y, gap, t, o = {}) { const b = (t % 3.4 < .13) ? .1 : 1; for (const s of [-1, 1]) { O(x + s * gap, y, o.w || 9, "#fff", (o.w || 9) * 1.1 * b); if (b === 1) { const W = o.w || 9; O(x + s * gap + (o.lx || 0), y + (o.ly || 0) + W * .08, W * .64, "#1e1420"); O(x + s * gap + (o.lx || 0) + W * .22, y + (o.ly || 0) - W * .16, W * .17, "#fff"); if (o.lid) { c.save(); c.beginPath(); c.ellipse(x + s * gap, y, W + 1.5, W * 1.1 + 1.5, 0, 0, TAU); c.clip(); R(x + s * gap - W - 2, y - W * 1.1 - 3, W * 2 + 4, W * .62 + 3, o.lid); c.restore(); } } } }
function mouth(x, y, m, w = 17) { const o = m.o * 15; if (o < 1.6) S(`M${x - w * .8} ${y} Q${x} ${y + (m.smile ?? 4)} ${x + w * .8} ${y}`, "#5a1f26", 4); else { const W = m.r ? w * .6 : w; O(x, y + o * .25, W, "#5a1f26", o * .75 + 2); if (o > 7) { c.save(); c.beginPath(); c.ellipse(x, y + o * .25, W, o * .75 + 2, 0, 0, TAU); c.clip(); O(x, y + o * .9, W * .7, "#d9646c", o * .4); R(x - W, y - o * .5 - 2, W * 2, 4.5, "#fff"); c.restore(); } } }
function general(t, o) {
  const m = say("g")(t), sk = "#e0a27c", sd = "#c4805d", ol = "#66713c", od = "#4d562c"; const nod = -m.o * 4 + Math.sin(t * 1.7) * 1.5;
  F("M-128 0 L-120 -226 C-112 -286 -64 -306 0 -306 C64 -306 112 -286 120 -226 L128 0 Z", ol); F("M30 -305 C84 -300 113 -282 120 -226 L128 0 H58 Z", od);
  F("M-30 -306 L0 -250 L30 -306 Z", "#efe6cf"); F("M-7 -290 H7 L11 -196 L0 -180 L-11 -196 Z", "#3a2f22"); for (const y of [-160, -112, -64]) O(6, y, 6, "#e8b93e");
  [["#c8372d", 0, 0], ["#2f62b5", 24, 0], ["#e8b93e", 48, 0], ["#efe6cf", 12, 17], ["#c8372d", 36, 17]].forEach(([k, x, y]) => R(-98 + x, -218 + y, 21, 13, k)); F("M-124 -248 L-66 -290 L-58 -276 L-118 -232 Z", "#e8b93e"); F("M124 -248 L66 -290 L58 -276 L118 -232 Z", "#c9992b");
  at(0, nod, 1, () => {
    R(-26, -330, 52, 34, sd); O(-62, -382, 13, sd); O(62, -382, 13, sd); F("M-60 -420 C-64 -340 -44 -312 0 -312 C44 -312 64 -340 60 -420 Z", sk); F("M22 -315 C50 -322 63 -350 60 -420 H40 C46 -360 40 -330 22 -315 Z", sd);
    if (o.capOff > .5) { F("M-61 -404 C-66 -452 -30 -462 0 -462 C30 -462 66 -452 61 -404 C50 -432 -50 -432 -61 -404 Z", "#b9b2a6"); }
    else { F("M-78 -432 C-92 -470 -50 -488 0 -488 C50 -488 92 -470 78 -432 Z", ol); F("M30 -486 C70 -482 88 -464 78 -432 H48 Z", od); R(-66, -434, 132, 20, od); F("M-64 -416 H64 C58 -398 -58 -398 -64 -416 Z", ART2.ink); O(0, -448, 13, "#e8b93e"); F("M0 -458 L3 -451 L10 -451 L5 -446 L7 -439 L0 -443 L-7 -439 L-5 -446 L-10 -451 L-3 -451 Z", od); }
    eyes(0, -378, 24, t, { lid: sd, lx: o.lx ?? 3, ly: o.ly ?? 0 }); const br = o.sad ? 1 : -1; S(`M-40 ${-394 - 4 * br - m.o * 5} L-13 ${-394 + 4 * br * -1 - m.o * 3}`, "#8d8577", 9); S(`M40 ${-394 - 4 * br - m.o * 5} L13 ${-394 + 4 * br * -1 - m.o * 3}`, "#8d8577", 9);
    F("M-9 -372 C-14 -352 -14 -346 0 -345 C14 -346 14 -352 9 -372 Z", sd); mouth(0, -326, m, 16); F("M0 -347 C-14 -353 -38 -350 -44 -330 C-30 -335 -14 -331 0 -337 C14 -331 30 -335 44 -330 C38 -350 14 -353 0 -347 Z", "#b9b2a6");
  });
  if (o.point) { const [hx, hy] = o.point; S(`M96 -226 Q${(96 + hx) / 2 + 52} ${(-226 + hy) / 2 + 60} ${hx} ${hy}`, od, 42); O(hx, hy, 19, sk); S(`M${hx} ${hy} L${hx + o.stick[0]} ${hy + o.stick[1]}`, "#5b3a22", 7); O(hx, hy, 13, sd); }
  if (o.capOff > .5) { S("M-100 -210 Q-132 -120 -18 -150", od, 44); at(8, -176, .82, () => { S("M-78 30 C-92 -8 -50 -26 0 -26 C50 -26 92 -8 78 30 L64 46 C58 64 -58 64 -64 46 Z", "#2f3618", 7); F("M-78 30 C-92 -8 -50 -26 0 -26 C50 -26 92 -8 78 30 Z", "#8a9655"); R(-66, 28, 132, 20, od); F("M-64 46 H64 C58 64 -58 64 -64 46 Z", ART2.ink); O(0, 14, 13, "#e8b93e"); }); O(-14, -150, 18, sk); }
}
function maths(t, o) {
  const m = say("m")(t), sk = "#f0c3a0", sd = "#d79e7a", su = "#8a4f35", sD = "#6d3a26";
  F("M-86 0 L-80 -166 C-74 -210 -44 -224 0 -224 C44 -224 74 -210 80 -166 L86 0 Z", su); F("M22 -223 C54 -220 75 -206 80 -166 L86 0 H42 Z", sD); F("M-24 -224 L0 -166 L24 -224 Z", "#fbf6ea"); F("M-6 -214 H6 L9 -140 L0 -126 L-9 -140 Z", "#2c5b74"); S("M-26 -222 L-6 -150 L-12 -60", sD, 4); S("M26 -222 L6 -150 L12 -60", "#54291a", 4);
  at(0, -m.o * 3 + Math.sin(t * 1.9 + 1) * 1.5, 1, () => {
    R(-17, -244, 34, 28, sd); O(-47, -288, 10, sd); O(47, -288, 10, sd); F("M-46 -318 C-50 -254 -28 -232 0 -232 C28 -232 50 -254 46 -318 Z", sk); F("M16 -234 C40 -242 49 -268 46 -318 H32 C36 -272 30 -248 16 -234 Z", sd);
    F("M-49 -304 C-58 -352 -24 -366 6 -362 C40 -360 56 -338 49 -304 C44 -326 30 -334 8 -332 C-14 -330 -40 -330 -49 -304 Z", "#3b2618");
    eyes(0, -290, 20, t + 1.2, { w: 7.5, lid: sd, lx: o.lx ?? -3 }); c.strokeStyle = ART2.ink; c.lineWidth = 4; for (const s of [-1, 1]) { c.beginPath(); c.arc(s * 20, -290, 15.5, 0, TAU); c.stroke(); } S("M-5 -292 Q0 -296 5 -292", ART2.ink, 4);
    S(`M-31 ${-313 - m.o * 5} L-11 ${-316 - m.o * 4}`, "#3b2618", 5); S(`M31 ${-313 - m.o * 5} L11 ${-316 - m.o * 4}`, "#3b2618", 5); S("M0 -280 Q-7 -266 2 -265", sd, 4); mouth(0, -250, m, 12);
  });
  if (o.finger > 0) { const f = o.finger; S(`M-70 -160 Q-112 ${mix(-90, -130, f)} ${mix(-84, -98, f)} ${mix(-60, -218, f)}`, sD, 32); const hx = mix(-84, -98, f), hy = mix(-60, -226, f); O(hx, hy, 14, sk); S(`M${hx} ${hy - 6} L${hx - 3} ${hy - 34}`, sk, 9); }
  else { R(-62, -112, 66, 84, "#fbf6ea"); R(-62, -112, 9, 84, "#c8372d"); for (let i = 0; i < 4; i++) R(-46, -96 + i * 16, 40 - (i % 2) * 12, 4, "#b8ab93"); O(6, -66, 14, sk); }
}
function bubble(t, l, sx, sy, y, o = {}) { // words come out of the speaker
  const ch = chunksOf(l); let n = 0; while (n + 1 < ch.length && t >= ch[n + 1].s - .06) n++; if (t < l.s - .1 || t > l.e + .45) return; const lines = wrap(ch[n].w, 46, o.max || 400), h = lines.length * 46 + 34, w = Math.max(...lines.map(x => x.wd)) + 56, lo = o.lo || 22, x = Math.max(lo, Math.min(540 - w - 18, sx - w / 2));
  at(sx, sy, .85 + .15 * pop(t, ch[n].s - .1, .2), () => { c.translate(-sx, -sy); c.fillStyle = "#fff"; c.beginPath(); c.roundRect(x, y - h, w, h, 26); c.fill(); F(`M${sx - 16} ${y - 4} L${sx + 4} ${y + 30} L${sx + 20} ${y - 4} Z`, "#fff"); lines.forEach((ln, k) => ln.forEach(q => T(q.w, x + (w - ln.wd) / 2 + q.x, y - h + 52 + k * 46, 46, ART2.ink, 800, "left"))); });
}
function dusk() { R(0, 0, 540, 960, lg(0, 700, ...ART2.sky)); O(400, 560, 74, "#ffe0a3"); O(400, 560, 120, "rgba(255,224,163,.18)"); }
function apron(t, a, o = {}) { // parking bays from above: some full, some empty
  R(0, 0, 540, 960, "#4b3a63"); F("M0 0 H540 V960 Z", "#54426d"); for (let r = 0; r < 4; r++) for (let q = 0; q < 2; q++) { const x = 140 + q * 260, y = 130 + r * 208, i = r * 2 + q; S(`M${x - 112} ${y + 86} V${y - 84} H${x + 112} V${y + 86}`, "#e7c868", 4); const empty = [1, 2, 5, 7].includes(i);
    if (!empty) { at(x + 13, y + 15, .5, () => { for (const s of [-1, 1]) { F(WING(s), "rgba(30,18,45,.45)"); F(TAIL(s), "rgba(30,18,45,.45)"); } F(BODY, "rgba(30,18,45,.45)"); }); at(x, y, .5, () => bomber({ body: "#8b9a6a", shade: "#6b7a4e", light: "#a9b689", glass: "#bfe3ea", hole: "#2a1b3b", holes: HOLES.map((_, j) => [j, (j * 5 + i * 3) % 7 < 3 ? 1.25 : 0]) })); }
    else at(x, y, .5, () => { bomber({ ghost: "#f5efe4", w: 6 }); if (o.hit) bomber({ ghost: "rgba(0,0,0,0)", engHit: [[-74], [74, 136], [-136], [74]][i % 4], hit: "#ff6b57" }); }, 0, K(t, a + r * .12, .4)); } }
function v2(t) {
  const l = L, I = ART2.ink; if (t < l[1].s - .25) {
    dusk(); for (let i = 0; i < 5; i++) cloud(((i * 170 + t * 14) % 760) - 100, 120 + i * 84, 1 + (i % 2) * .6, "rgba(255,196,170,.22)"); F("M0 700 H540 V960 H0 Z", "#3a2850"); F("M238 700 H302 L470 960 H70 Z", "#54426d"); for (let i = 0; i < 6; i++) { const u = ((i / 6 + t * .12) % 1) ** 2; const yy = 706 + u * 250; if (yy < 735 || yy > 850) R(270 - 5 - u * 7, yy, 10 + u * 14, 8 + u * 26, "#e7c868"); } F("M0 700 V640 C40 604 110 604 150 640 V700 Z", "#2c1d42"); R(26, 662, 98, 38, "#f5b469"); F("M424 700 V664 H540 V700 Z", "#2c1d42");
    [[130, 300, .3, .4], [392, 246, .22, .9], [270, 420, .62, 0]].forEach(([x, y, s, d]) => { const u = clamp((t + .6 - d) / 4.4), k = s * (.45 + u * 1.15); at(x + (270 - x) * u * .2, y + u * 90 + Math.sin(t * 2 + x) * 4, k, () => { front(I, "#f7c98a"); [[-150, 4], [-92, 6], [96, 2], [172, 5], [-40, 2], [14, 12]].forEach(([a, b]) => O(a, b - 1, 5, "#ffb27a")); }); });
    captions(t, 800, { col: "#fff", hot: "#ffd98a" }); at(270, 92, 1, () => T("A popular war story, retold", 0, 0, 28, "#ffe9c9", 650, "center", "normal"), 0, K(t, .2, .4)); return; }
  const bays = t >= l[4].e + .25 && t < l[5].s - .15, tail = t >= l[6].s - .3;
  if (bays || tail) { const z = 1.12 - clamp((t - (bays ? l[4].e : l[6].s)) / 9) * .1; c.save(); c.translate(270, 480); c.scale(z, z); c.translate(-270, -480); apron(t, bays ? l[4].e + .3 : 0, { hit: t > l[4].e + .9 }); c.restore();
    if (tail) { const e = K(t, l[7].e + .1, .5); R(0, 690, 540, 270, I); captions(t, 782, { col: "#fff", hot: "#ffd98a", size: 50, hold: .1 }); if (e > 0) at(270, 772, 1, () => { T("Survivorship bias", 0, 0, 62, "#fff"); T("Based on Abraham Wald's work, 1943", 0, 38, 25, "#ffe9c9", 600, "center", "normal"); T("Gyan Scroll", 0, 100, 28, "#ffd98a"); }, 0, e); } return; }
  // in the hangar
  const close = t >= l[5].s - .15; c.save(); if (close) { c.translate(270, 640); c.scale(1.3, 1.3); c.translate(-205, -600); }
  R(-200, -200, 940, 1300, "#51395f"); F("M-200 -200 H740 V60 L270 -20 L-200 60 Z", "#3c2850"); for (let i = 0; i < 7; i++) R(-40 + i * 104, 20, 7, 760, "#48325a"); F("M330 960 L190 90 H350 L540 700 V960 Z", "rgba(255,190,120,.10)"); R(-200, 800, 940, 400, "#33224a");
  R(48, 48, 444, 322, "#2c1d42"); R(40, 38, 444, 322, "#7a5236"); R(52, 50, 420, 298, "#f7efdc"); S("M90 366 L60 800 M436 366 L470 800", "#7a5236", 12);
  const w = l[1].s + .25; at(262, 199, .92, () => { bomber({ body: "#4f4a68", shade: "#3b3652", light: "#6d6889", glass: "#cfe6ea", hole: "#e2543f", holes: HOLES.map((_, j) => [j, 1]) }); if (t > l[2].s + 1.1 && t < l[4].e + 1) for (const x of ENG) { c.strokeStyle = "#2c7a8c"; c.lineWidth = 6; const p = pop(t, l[2].s + 1.1 + Math.abs(x) * .001, .3); c.beginPath(); c.arc(x, ey(x) + 6, 30 * p, 0, TAU); c.stroke(); } if (t > l[1].s + .3 && t < l[2].s) for (const s of [-1, 1]) { c.strokeStyle = "#e2543f"; c.lineWidth = 5; c.beginPath(); c.ellipse(s * 150, -4, 62 * pop(t, l[1].s + .6, .3), 32 * pop(t, l[1].s + .6, .3), s * .1, 0, TAU); c.stroke(); } });
  const pt = t < l[2].s ? K(t, l[1].s, .35) : 1 - K(t, l[2].s, .4), sad = close;
  at(405, 975, 1, () => maths(t, { finger: Math.max(K(t, l[2].s, .3) * (1 - K(t, l[3].s, .3)), K(t, l[4].s, .3) * (close ? 0 : 1)), lx: close ? -3 : -3 }));
  at(148, 985, 1, () => general(t, { point: pt > .02 && !close ? [mix(70, 124, pt), mix(-150, -352, pt) + Math.sin(t * 9) * 4 * pt] : null, stick: [mix(20, 26, pt), mix(-60, -250, pt)], capOff: sad ? 1 : 0, sad, lx: t > l[3].s ? 4 : 2, ly: sad ? 4 : t < l[2].s ? -4 : 0 })); c.restore();
  for (const [i, sx, sy] of [[1, 150, 500], [2, 404, 625], [3, 150, 500], [4, 404, 625]]) bubble(t, l[i], sx, sy, sy - 36, sx > 300 ? { lo: 232, max: 240 } : {}); if (close) bubble(t, l[5], 205, 508, 474);
}

/* ================= 3. A drawn presenter ================= */
function host(t, o) {
  const m = say("p")(t), sk = "#b97a50", sd = "#9a5f3b", hr = "#231318", sh = "#17606b", sD = "#0f4750", sway = Math.sin(t * .9) * 4, tilt = Math.sin(t * .7) * .025 + (o.tilt || 0);
  at(sway, 0, 1, () => {
    at(0, -330, 1, () => { F("M-104 -120 C-128 -30 -120 80 -96 120 C-40 150 40 150 96 120 C120 80 128 -30 104 -120 Z", hr); }, tilt * .6);
    F("M-196 0 L-186 -176 C-176 -250 -116 -278 -46 -292 H46 C116 -278 176 -250 186 -176 L196 0 Z", sh); R(-196, -1, 392, 200, sh); R(128, -1, 68, 200, sD); F("M96 -280 C150 -264 180 -236 186 -176 L196 0 H128 Z", sD); F("M-32 -340 H32 V-292 C32 -262 -32 -262 -32 -292 Z", sd); F("M-46 -294 C-40 -250 -14 -232 0 -196 C14 -232 40 -250 46 -294 L60 -290 C54 -238 22 -216 0 -168 C-22 -216 -54 -238 -60 -290 Z", "#f3b53f");
    at(0, -330 - m.o * 4, 1, () => {
      O(-80, -72, 14, sd, 19); O(80, -72, 14, sd, 19); O(-81, -46, 6, "#f3b53f"); O(81, -46, 6, "#f3b53f"); F("M-80 -110 C-84 -20 -50 22 0 24 C50 22 84 -20 80 -110 C76 -160 -76 -160 -80 -110 Z", sk); F("M30 19 C62 6 83 -30 80 -110 H60 C66 -40 56 -4 30 19 Z", sd);
      F("M-88 -76 C-104 -178 -48 -204 6 -202 C64 -202 104 -170 88 -76 C82 -112 64 -134 30 -146 C2 -136 -50 -140 -70 -112 C-80 -100 -84 -90 -88 -76 Z", hr); S("M-40 -186 C-10 -194 20 -190 44 -176", "#4a2b30", 5);
      eyes(0, -72, 33, t, { w: 12.5, lid: sd, lx: (o.look || 0) * 4, ly: (o.lookY || 0) * 4 }); for (const s of [-1, 1]) { S(`M${s * 18} -84 Q${s * 33} -91 ${s * 48} -80`, hr, 5); S(`M${s * 17} ${-104 - m.o * 7 - (o.brow || 0) * 6} Q${s * 33} ${-113 - m.o * 7 - (o.brow || 0) * 9} ${s * 50} ${-102 - m.o * 5}`, hr, 8); }
      S("M0 -66 Q-9 -42 3 -40", sd, 5); O(-46, -34, 14, "rgba(214,96,72,.22)", 9); O(46, -34, 14, "rgba(214,96,72,.22)", 9); mouth(0, -12, { o: m.o * 1.35, r: m.r, smile: 13 }, 23);
    }, tilt);
    for (const [s, g] of [[1, o.hr || 0], [-1, o.hl || 0]]) if (g > 0) { const hx = s * mix(150, 176, g), hy = mix(-20, -262, g) + Math.sin(t * 5.2 + s) * 7 * g; S(`M${s * 164} -150 Q${s * 236} ${mix(-20, -96, g)} ${hx} ${hy + 26}`, s > 0 ? sD : sh, 52); at(hx, hy, 1, () => { O(0, 4, 24, sk); for (let i = 0; i < 4; i++) S(`M${-15 + i * 10} -8 L${-20 + i * 13.5} ${-36 + Math.abs(i - 1.5) * 5}`, sk, 10.5); S(`M${-s * 18} 6 L${-s * 34} -8`, sk, 11); }, s * .12 + Math.sin(t * 4) * .05); }
  });
}
function v3(t) {
  const l = L, I = "#3b0f12", O1 = "#f9a06f"; R(0, 0, 540, 960, O1); F("M0 0 H540 V640 H0 Z", "#fbb287");
  // a small study: shelf, lamp, plant
  R(22, 300, 150, 9, "#a34a33"); [["#1d3fb8", 14, 78], ["#fff1df", 22, 92], ["#a01f3c", 17, 70], ["#14616b", 24, 86], ["#f3b53f", 15, 96], ["#3b0f12", 20, 74]].reduce((x, [k, w, h]) => (R(x, 300 - h, w, h, k), R(x, 300 - h + 14, w, 4, "rgba(255,255,255,.35)"), x + w + 3), 28);
  O(470, 250, 120, "rgba(255,240,205,.35)"); S("M470 640 V270", I, 7); F("M424 270 L446 200 H494 L516 270 Z", "#fff1df"); F("M0 640 H540 V960 H0 Z", "#c65f43");
  at(66, 640, 1, () => { for (const [a, h] of [[-.55, 130], [-.2, 170], [.18, 158], [.55, 120]]) at(0, -40, 1, () => F(`M0 0 C-26 ${-h * .4} -16 ${-h * .8} 0 ${-h} C16 ${-h * .8} 26 ${-h * .4} 0 0 Z`, a < 0 ? "#2c6b4a" : "#3c8159"), a); F("M-36 -50 H36 L27 10 H-27 Z", "#fff1df"); });
  const up = IO(t, l[1].s - .35, .6) * (1 - IO(t, l[6].s - .3, .6)), hy = mix(900, 965, up), hs = mix(1.14, .92, up);
  const hand = (a, b) => K(t, a, .3) * (1 - K(t, b, .3)), G = "#fff6ea";
  at(270, hy, hs, () => host(t, { hr: Math.max(hand(l[0].s + 2.2, l[0].e), hand(l[1].e - 1.4, l[2].s), hand(l[4].s + 1.2, l[4].e), hand(l[6].e - 1.6, l[6].e + .8)), hl: Math.max(hand(l[1].e - 1.4, l[2].s), hand(l[2].s + .3, l[2].e - 1), hand(l[5].s + 2.6, l[5].e)), look: up > .5 && ((t * .5) % 2 < .7) ? .3 : 0, lookY: up > .5 && ((t * .5) % 2 < .7) ? -1 : 0, brow: t < l[1].s || t > l[6].s ? 1 : 0, tilt: hand(l[2].e - 1.4, l[2].e) * .07 }));
  if (up > 0) at(270, mix(-260, 236, up), 1, () => { // the card she is talking about
    R(-222, -152, 456, 318, "rgba(59,15,18,.22)"); R(-230, -160, 460, 318, G); const wn = t >= l[4].s - .1 && t < l[5].s - .1, fr = t >= l[5].s - .1, B = "#1d3fb8";
    if (!wn && !fr) { const hs2 = HOLES.map((_, i) => [i, pop(t, l[1].s + 2.6 + i * .06, .2)]), g = K(t, l[3].s + 2.6, .5); at(0, -2, mix(.95, .5, g), () => { if (g) c.translate(-210 * g, 0); bomber({ body: I, shade: "#260708", light: "#7a3a3c", glass: "#f9c9a8", hole: "#f9a06f", holes: hs2 }); if (t > l[2].s && t < l[3].s) { const p = pop(t, l[2].s + .6, .3); for (const x of [-172, 172]) at(x, -2, 1.3 * p, () => plate("#c9552f", "#fff")); if (t > l[2].e - 1.3) S(`M-196 -44 L-148 40 M-148 -44 L-196 40 M148 -44 L196 40 M196 -44 L148 40`, I, 11); } });
      if (g) { at(115, -2, .5, () => { bomber({ ghost: B, w: 7, engHit: [-74, 136], hit: B }); }, 0, g); T("came back", -105, 128, 28, I, 700); T("hit in the engines", 115, 128, 28, B, 700); } }
    if (wn) { const p = l[4].s; T("Survivorship bias", 0, -92, 54, I); for (let i = 0; i < 18; i++) { const w = [4, 13].includes(i), x = -184 + (i % 9) * 46, y = 0 + Math.floor(i / 9) * 88; at(x, y, .5, () => w ? (person(B), F("M-20 -48 L-22 -72 L-9 -60 L0 -76 L9 -60 L22 -72 L20 -48 Z", "#f3b53f")) : person("#e6c9b3"), 0, w ? pop(t, p + .3, .3) : K(t, p + 2 + i * .04, .4) * (t > p + 3.6 ? 1 - .55 * K(t, p + 3.6, .6) : 1)); } }
    if (fr) { const p = l[5].s, n = K(t, p + 2.6, .5); at(mix(0, -150, n), 2, 1.25, () => { person(B); R(24, 20, 34, 42, "#2c6b4a"); T("₹", 41, 51, 28, "#fff"); }, 0, pop(t, p + .1, .3)); for (let i = 0; i < 12; i++) { const a = p + 2.7 + i * .09, back = K(t, l[5].e - 1.3 + i * .05, .5); at(-24 + (i % 4) * 66 + back * 30, -88 + Math.floor(i / 4) * 88, .5, () => person("#c98d70"), 0, K(t, a, .3) * (1 - back * .75)); } } });
  if (t >= l[6].s - .3) { const e = K(t, l[6].e + .1, .4); if (e) at(270, 150, 1, () => { R(-222, -66, 444, 106, I); T("Who did the same and failed?", 0, 0, 37, "#fff"); T("Gyan Scroll", 0, 30, 21, O1, 700); }, 0, e); }
  captions(t, 818, { col: "#fff", hot: "#ffc7a3", box: I, size: 48, max: 440, hold: .6 });
}
const REELS = { 1: v1, 2: v2, 3: v3 };
window.frame = (n, t, q = .92) => { c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; REELS[n](t); return cv.toDataURL("image/jpeg", q).slice(23); };
window.load = async (n, d) => { D = d; L = d.lines; for (const [k, st] of [["Anek", "100%"], ["AnekC", "75%"]]) document.fonts.add(await new FontFace(k, "url(anek-latin.woff2)", { weight: "100 800", stretch: st }).load()); };
