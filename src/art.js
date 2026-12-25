// Every idea gets a small two-ink diagram that shows the idea, drawn from a few reusable forms.
// Classes: i = ink stroke, p = pop stroke, I = ink fill, P = pop fill, d = draws itself in, g = grows, f = fades in
const ART = (() => {
  const W = 340, H = 250;
  const svg = (body, label) => `<svg class="art" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label || "Diagram"}">${body}</svg>`;
  const T = (x, y, s, c = "", a = "middle") => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
  const L = (x1, y1, x2, y2, c = "i") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}"/>`;
  const dly = n => `style="--d:${n.toFixed(2)}s"`;
  const F = {
    forget() {
      return svg(
        L(30, 215, 320, 215) + L(30, 215, 30, 25) +
        `<path pathLength="1" class="i d thin" d="M30 40 C60 160 120 195 315 202"/>` +
        `<path pathLength="1" class="p d" ${dly(.5)} d="M30 40 C42 95 60 120 85 132 L85 45 C110 85 135 103 165 110 L165 45 C200 72 250 84 315 88"/>` +
        T(315, 112, "with recall", "", "end") + T(315, 194, "without", "", "end") + T(320, 238, "days", "", "end") + T(38, 24, "memory", "", "start"), "Memory falls fast without review and slowly with it");
    },
    bars(rows, cap) {
      const max = Math.max(...rows.map(r => r[1])), bw = 96;
      return svg(L(30, 200, 310, 200) + rows.map(([l, v, pop], k) => {
        const h = Math.max(6, v / max * 150), x = 56 + k * 132;
        return `<rect class="${pop ? "P" : "I"} g" ${dly(k * .25)} x="${x}" y="${200 - h}" width="${bw}" height="${h}"/>` + T(x + bw / 2, 200 - h - 10, v.toLocaleString("en-IN"), "num") + T(x + bw / 2, 221, l);
      }).join("") + T(170, 243, cap, "sm"), `${cap}: ${rows.map(r => r[0] + " " + r[1]).join(", ")}`);
    },
    overlap(a, b) {
      return svg(`<circle class="I f" cx="122" cy="122" r="82"/><circle class="P f" ${dly(.3)} cx="224" cy="122" r="82"/><path class="I f" ${dly(.6)} d="M173 58 A82 82 0 0 1 173 186 A82 82 0 0 1 173 58"/>` +
        T(92, 128, a, "inv") + T(252, 128, b, "inv") + T(173, 236, "what stays behind", "sm") + L(173, 192, 173, 220, "i thin"), "Task A overlaps into task B");
    },
    chain([a, b]) {
      const box = (x, t, c) => { const w = t.split(" "), m = Math.ceil(w.length / 2), l = w.length > 1 ? [w.slice(0, m).join(" "), w.slice(m).join(" ")] : [t];
        return `<rect class="${c} f" ${dly(x > 100 ? .7 : 0)} x="${x}" y="70" width="122" height="110"/>` + l.map((s, k) => T(x + 61, 131 + (k - (l.length - 1) / 2) * 24, s, "inv")).join(""); };
      return svg(box(14, a, "I") + `<path pathLength="1" class="i d" ${dly(.3)} d="M142 125 H194 M180 111 L194 125 L180 139"/>` + box(204, b, "P"), `${a}, then ${b}`);
    },
    steps(ls) {
      const n = ls.length, w = 300 / n, s = 150 / n;
      return svg(ls.map((l, k) => `<rect class="${k === 0 ? "P" : "I"} g" ${dly(k * .18)} x="${20 + k * w}" y="${215 - s * (k + 1)}" width="${w - 4}" height="${s * (k + 1)}"/>` + T(20 + k * w + (w - 4) / 2, 215 - s * (k + 1) - 9, l, n > 3 ? "" : "sm")).join("") + L(14, 217, 326, 217), ls.join(", then "));
    },
    grow(ls) {
      return svg(L(24, 215, 322, 215) + ls.map((l, k) => { const h = 20 * 2 ** k, x = 34 + k * 74; return `<rect class="${k === ls.length - 1 ? "P" : "I"} g" ${dly(k * .22)} x="${x}" y="${215 - h}" width="60" height="${h}"/>` + T(x + 30, 206 - h, l, "num2"); }).join("") + T(170, 239, "one doubling at a time", "sm"), "A number doubling three times");
    },
    scale(l, r) {
      return svg(`<path class="I" d="M170 70 L196 220 H144 Z"/><g class="tilt">${L(50, 70, 290, 70)}<path class="i thin" d="M50 70 L22 135 H78 Z M290 70 L262 135 H318 Z"/><rect class="P" x="14" y="135" width="72" height="44"/><rect class="I" x="262" y="135" width="56" height="30"/>${T(50, 163, l, "inv sm2")}${T(290, 156, r, "inv sm2")}</g><circle class="P" cx="170" cy="70" r="9"/>`, `${l} outweighs ${r}`);
    },
    iceberg(a, b) {
      return svg(`<path class="P f" d="M170 28 L214 92 H122 Z"/><path class="I f" ${dly(.4)} d="M96 104 H246 L278 158 L212 232 L126 226 L62 160 Z"/>` + `<path class="i thin" d="M10 98 H330"/>` + T(228, 66, a, "", "start") + T(170, 170, b, "inv"), `${a} above the line, ${b} below it`);
    },
    jars(ls) {
      const w = 300 / ls.length;
      return svg(ls.map((l, k) => { const x = 20 + k * w, b = w - 16, h = [92, 58, 34][k] || 50; return `<rect class="${k ? "P" : "I"} g" ${dly(k * .2)} x="${x + 6}" y="${196 - h}" width="${b - 12}" height="${h}"/><path class="i" d="M${x + 8} 62 H${x + b - 8} M${x + 14} 62 V76 Q${x} 82 ${x} 96 V190 Q${x} 202 ${x + 12} 202 H${x + b - 12} Q${x + b} 202 ${x + b} 190 V96 Q${x + b} 82 ${x + b - 14} 76 V62"/>` + T(x + b / 2, 228, l); }).join(""), "Jars: " + ls.join(", "));
    },
    coins(n) {
      return svg(Array.from({ length: n }, (_, k) => { const x = k ? 128 + ((k - 1) % 3) * 72 : 48, y = k ? 58 + Math.floor((k - 1) / 3) * 68 : 126; return `<circle class="${k ? "I" : "P"} f" ${dly(k * .07)} cx="${x}" cy="${y}" r="29"/>` + T(x, y + 7, "₹", "inv"); }).join("") + L(88, 28, 88, 224, "i thin") + T(48, 186, "you, first", ""), "One coin of ten set aside first");
    },
    clock(f) {
      const a = f * 2 * Math.PI, x = 170 + 88 * Math.sin(a), y = 122 - 88 * Math.cos(a);
      return svg(`<circle class="i" cx="170" cy="122" r="100"/><path class="P f" d="M170 122 V34 A88 88 0 1 1 ${x.toFixed(1)} ${y.toFixed(1)} Z"/>` + T(170, 160, "the work", "inv") + `<g class="spin">${L(170, 122, 170, 44)}</g><circle class="I" cx="170" cy="122" r="7"/>`, "Work swelling to fill the whole clock");
    },
    dots(n, pop, cols) {
      const rows = Math.ceil(n / cols), s = Math.min(300 / cols, 210 / rows), ox = (W - s * cols) / 2 + s / 2, oy = (H - s * rows) / 2 + s / 2;
      return svg(Array.from({ length: n }, (_, k) => `<circle class="${pop.includes(k) ? "P" : "I"} f" ${dly(pop.includes(k) ? .5 : 0)} cx="${ox + (k % cols) * s}" cy="${oy + Math.floor(k / cols) * s}" r="${s * .36}"/>`).join(""), `${pop.length} of ${n} dots stand out`);
    },
    target(l) {
      return svg(`<circle class="i thin" cx="150" cy="125" r="104"/><circle class="i" cx="150" cy="125" r="70"/><circle class="I" cx="150" cy="125" r="34"/><path pathLength="1" class="p d" ${dly(.3)} d="M326 24 L222 92 M222 92 l8 -20 M222 92 l22 -1"/><circle class="P f" ${dly(.9)} cx="214" cy="97" r="11"/>` + T(262, 126, l, "", "start"), `An arrow lands on the ${l.toLowerCase()}, not the centre`);
    },
    web() {
      const A = [[60, 70], [34, 130], [84, 150], [112, 96], [62, 200]], B = [[262, 66], [304, 112], [240, 130], [292, 180], [236, 196]];
      const mesh = s => s.map((a, i) => s.slice(i + 1).map(b => L(...a, ...b, "i thin")).join("")).join("");
      return svg(mesh(A) + mesh(B) + `<path pathLength="1" class="p d" ${dly(.4)} d="M112 96 L240 130"/>` + [...A, ...B].map(([x, y], k) => `<circle class="${k === 3 || k === 7 ? "P" : "I"}" cx="${x}" cy="${y}" r="12"/>`).join("") + T(178, 92, "weak tie", ""), "Two tight groups joined by one weak tie");
    },
    rings(a, b) {
      return svg(`<circle class="i" cx="170" cy="125" r="112"/><circle class="P f" ${dly(.2)} cx="170" cy="146" r="64"/>` + T(170, 152, a, "inv") + T(170, 54, b), `${a} inside, ${b} outside`);
    },
    rock() {
      return svg(L(10, 200, 330, 200) + `<path class="I" d="M118 200 L132 122 L176 92 L220 116 L236 200 Z"/><path pathLength="1" class="p d" ${dly(.3)} d="M16 186 H92 C112 186 104 74 176 74 C250 74 236 186 262 186 H322 M308 172 L322 186 L308 200"/>`, "A path that climbs over a rock");
    },
    plane() {
      const holes = [[60, 120], [82, 132], [104, 118], [236, 120], [258, 132], [280, 118], [170, 156], [163, 172], [177, 178], [92, 112], [248, 112]];
      return svg(`<path class="I" d="M170 18 C184 18 188 40 188 62 V98 L326 120 V146 L188 140 L184 200 L216 218 V232 L170 224 L124 232 V218 L156 200 L152 140 L14 146 V120 L152 98 V62 C152 40 156 18 170 18 Z"/>` + holes.map(([x, y], k) => `<circle class="paper f" ${dly(k * .05)} cx="${x}" cy="${y}" r="5"/>`).join("") + `<circle class="p f" ${dly(.8)} cx="170" cy="58" r="28"/>` + T(210, 44, "armour here", "", "start"), "Bomber with bullet holes everywhere except near the cockpit and engine");
    },
    zero() {
      return svg(`<path class="i" d="M14 150 H326"/>` + [-3, -2, -1, 0, 1, 2, 3].map(k => L(170 + k * 48, 140, 170 + k * 48, 160) + (k ? T(170 + k * 48, 186, k < 0 ? "−" + -k : k) : "")).join("") + `<circle class="p big f" ${dly(.2)} cx="170" cy="150" r="30"/>` + T(74, 112, "debts") + T(266, 112, "fortunes") + T(170, 100, "0", "num"), "Number line with debts left of zero and fortunes right");
    },
    sun() {
      return svg(`<circle class="I" cx="170" cy="330" r="190"/>` + [[50, 176], [110, 143], [170, 138], [230, 143], [290, 176]].map(([x, y], k) => `<path pathLength="1" class="p d thin" ${dly(k * .08)} d="M${x} 8 V${y}"/>`).join("") + `<rect class="paper" x="164" y="140" width="12" height="44"/><path class="i" d="M258 162 L281 118"/><path class="p" d="M258 162 L279 176"/>` + T(170, 206, "well", "inv") + T(338, 108, "pointer", "", "end") + T(297, 150, "7°", "", "start"), "Sun rays straight down a well and at an angle to a pointer");
    },
    regress() {
      const p = [150, 128, 158, 140, 28, 132, 150, 122, 214, 136, 146, 130];
      return svg(`<path class="i thin dash" d="M14 138 H326"/><path pathLength="1" class="i d" d="${p.map((y, k) => (k ? "L" : "M") + (24 + k * 26.5) + " " + y).join(" ")}"/>` + p.map((y, k) => `<circle class="${k === 4 || k === 8 ? "P" : "I"} f" ${dly(.3 + k * .05)} cx="${24 + k * 26.5}" cy="${y}" r="${k === 4 || k === 8 ? 10 : 6}"/>`).join("") + T(148, 34, "best day", "", "start") + T(224, 240, "worst day", "") + T(326, 118, "usual", "", "end"), "Extreme days fall back to the usual level");
    },
  };
  return a => F[a[0]](...a.slice(1));
})();
if (typeof module !== "undefined") module.exports = ART;
