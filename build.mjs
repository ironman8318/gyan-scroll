// node build.mjs [site-url]   Checks the ideas, then writes the finished site to docs/ (GitHub Pages serves that folder).
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import crypto from "node:crypto";
const SITE = (process.argv[2] || process.env.SITE_URL || "").replace(/\/$/, "");
const root = path.dirname(new URL(import.meta.url).pathname), src = p => path.join(root, "src", p), out = p => path.join(root, "docs", p);
const read = p => fs.readFileSync(src(p), "utf8");
const ctx = {}; vm.runInNewContext(["ideas-1.js", "ideas-2.js", "ideas-3.js", "ideas-4.js", "ideas-5.js", "ideas-6.js", "ideas.js", "art.js"].map(read).join("\n") + "\nthis.IDEAS=IDEAS;this.ART=ART;", ctx);
const { IDEAS, ART } = ctx;

/* checks: a broken idea should fail here, not on someone's phone */
const errs = [], ids = new Set(), topics = ["mind", "money", "work", "people", "life", "world"];
for (const i of IDEAS) {
  const bad = m => errs.push(`${i.id}: ${m}`);
  if (ids.has(i.id)) bad("duplicate id"); ids.add(i.id);
  if (!/^[a-z0-9-]+$/.test(i.id)) bad("id must be lower-case words and dashes");
  if (!topics.includes(i.topic)) bad("unknown topic"); if (!"smch".includes(i.ev)) bad("unknown evidence level");
  if (!i.src?.title || !i.src.author || !i.src.year || !(i.src.book || i.src.read)) bad("source is incomplete");
  for (const l of ["en", "hi"]) { const c = i[l]; if (!c) { bad("missing " + l); continue; }
    for (const k of ["hook", "idea", "eg", "try", "q", "why"]) if (!c[k]) bad(`${l}.${k} missing`);
    if (c.o?.length !== 3 || !(c.a >= 0 && c.a < 3)) bad(l + " needs 3 options and an answer");
    if (c.hook.length > 72) bad(`${l}.hook is ${c.hook.length} characters, max 72`); if (c.idea.length > 330) bad(`${l}.idea too long (${c.idea.length})`); if (c.eg.length > 330) bad(`${l}.eg too long (${c.eg.length})`); }
  if (i.en.a !== i.hi.a) bad("answers differ between languages");
  try { if (/undefined|NaN/.test(ART(i.art))) bad("diagram has undefined values"); } catch (e) { bad("diagram: " + e.message); }
}
if (errs.length) { console.error(errs.join("\n")); process.exit(1); }

fs.rmSync(path.join(root, "docs"), { recursive: true, force: true }); fs.mkdirSync(out("idea"), { recursive: true });
for (const f of fs.readdirSync(src("."))) if (f !== "sw.js" && !["audio", "video", "img", "reels"].includes(f)) fs.copyFileSync(src(f), out(f));
fs.writeFileSync(out(".nojekyll"), "");
/* recorded voice: use a recording only while its text is unchanged */
const spoken = new Function(read("app.js").match(/const sentences = [\s\S]*?\n  \}, \[\]\);|const sentences = [\s\S]*?, \[\]\);/)[0] + "return sentences")();
const script = c => [c.hook, c.idea, c.eg, c.try].flatMap(x => spoken(x).map(y => y.trim()));
const sha = s => crypto.createHash("sha1").update(s).digest("hex").slice(0, 12), AUDIO = { en: {}, hi: {} }; let stale = 0;
const HINDI = fs.existsSync(path.join(root, "tools/hindi.json")) ? JSON.parse(fs.readFileSync(path.join(root, "tools/hindi.json"), "utf8")) : {};
if (process.argv.includes("--script")) fs.writeFileSync(process.argv[process.argv.indexOf("--script") + 1], JSON.stringify(["en", "hi"].flatMap(l => IDEAS.map(i => ({ l, id: i.id, s: script(i[l]), h: sha(script(i[l]).join("|")), ...(l === "hi" && HINDI[i.id] ? { say: HINDI[i.id] } : {}) })))));
for (const l of ["en", "hi"]) for (const i of IDEAS) { const m = src(`audio/${l}/${i.id}.json`); if (!fs.existsSync(m)) continue; const j = JSON.parse(fs.readFileSync(m, "utf8"));
  if (j.h !== sha(script(i[l]).join("|"))) { stale++; continue; } AUDIO[l][i.id] = j.t; fs.mkdirSync(out("audio/" + l), { recursive: true }); fs.copyFileSync(src(`audio/${l}/${i.id}.mp3`), out(`audio/${l}/${i.id}.mp3`)); }
fs.writeFileSync(out("audio.js"), "const AUDIO = " + JSON.stringify(AUDIO) + ";\n");
console.log(`voice: ${Object.keys(AUDIO.en).length} English, ${Object.keys(AUDIO.hi).length} Hinglish recordings${stale ? `, ${stale} out of date (run tools/voice.py)` : ""}`);
/* videos: src/video/<language>/<idea id>.mp4 with a .jpg of the same name */
const VIDEO = { en: {}, hi: {} };
for (const l of ["en", "hi"]) for (const i of IDEAS) { const m = `video/${l}/${i.id}`; if (!fs.existsSync(src(m + ".mp4"))) continue; if (!fs.existsSync(src(m + ".jpg"))) { console.error(m + ".jpg is missing"); process.exit(1); } VIDEO[l][i.id] = 1; fs.mkdirSync(out("video/" + l), { recursive: true }); for (const x of [".mp4", ".jpg"]) fs.copyFileSync(src(m + x), out(m + x)); }
/* stories: every picture must exist, both languages must match, lines must stay short enough to read in one look */
{ const c = {}; vm.runInNewContext(read("stories.js") + ";this.S=STORIES;this.E=ENDINGS", c); const bad = [];
  for (const id of Object.keys(VIDEO.en)) for (const l of ["en", "hi"]) if (c.E[id]?.[l]?.length !== 2) bad.push(`${id} ${l}: the video has no ending text in stories.js`);
  for (const s of c.S) { for (const l of ["en", "hi"]) { const x = s[l]; if (!x || x.beats.length !== s.en.beats.length) bad.push(s.id + " " + l + ": beats differ"); for (const k of ["title", "sub", "point", "why", "try"]) if (!x[k]) bad.push(`${s.id} ${l}: ${k} missing`); x.beats.forEach((b, n) => { if (!fs.existsSync(src(`img/stories/${b.p}.webp`))) bad.push(`${s.id}: no picture ${b.p}`); if (b.t.length > 125) bad.push(`${s.id} ${l} ${n}: ${b.t.length} characters`); if (b.p !== s.en.beats[n].p) bad.push(`${s.id} ${l} ${n}: picture differs`); }); } if (s.video) { if (!fs.existsSync(src(`video/en/${s.id}.mp4`))) bad.push(s.id + ": video missing"); else for (const e of [".mp4", ".jpg"]) { fs.mkdirSync(out("video/en"), { recursive: true }); fs.copyFileSync(src(`video/en/${s.id}${e}`), out(`video/en/${s.id}${e}`)); } } }
  if (bad.length) { console.error(bad.join("\n")); process.exit(1); } fs.cpSync(src("img"), out("img"), { recursive: true }); console.log(`stories: ${c.S.length}`); }
fs.writeFileSync(out("video.js"), "const VIDEO = " + JSON.stringify(VIDEO) + ";\n");
console.log(`video: ${Object.keys(VIDEO.en).length} English, ${Object.keys(VIDEO.hi).length} Hinglish`);
/* full-screen reels: their own page at reels/, with the full idea behind "Read more" */
{ const RS = JSON.parse(read("reels/reels.json")), c = {}; new Function(read("stories.js") + ";this.S=STORIES").call(c); new Function(read("reels/scenes.js") + ";this.K=SCENES").call(c); const bad = [];
  const REELS = RS.map(r => {
    const st = r.story && c.S.find(x => x.id === r.id), i = !r.story && IDEAS.find(x => x.id === r.id), t = {}; if (!st && !i) bad.push(r.id + ": no such idea or story"); if (!c.K[r.scene]) bad.push(r.id + ": no scene " + r.scene);
    for (const l of ["en", "hi"]) { const f = `reels/audio/${r.id}-${l}`, j = fs.existsSync(src(f + ".json")) && JSON.parse(read(f + ".json")); if (r[l].length !== r.en.length || r.say.length !== r.en.length) bad.push(`${r.id} ${l}: captions differ in number`); if (!j || j.h !== sha(r[l].join("|"))) bad.push(`${r.id} ${l}: captions changed, run tools/reel-voice.py`); else t[l] = j.t; }
    const pick = x => ({ title: x.title, point: x.point, why: x.why, try: x.try });
    return { id: r.id, scene: r.scene, story: r.story, src: r.src, en: r.en, hi: r.hi, t, about: st ? { src: st.src, en: pick(st.en), hi: pick(st.hi) } : i && { ev: i.ev, src: i.src, en: { hook: i.en.hook, idea: i.en.idea, eg: i.en.eg, try: i.en.try }, hi: { hook: i.hi.hook, idea: i.hi.idea, eg: i.hi.eg, try: i.hi.try } } };
  });
  if (bad.length) { console.error(bad.join("\n")); process.exit(1); }
  fs.cpSync(src("reels"), out("reels"), { recursive: true, filter: f => !/\.json$/.test(f) }); fs.writeFileSync(out("reels/data.js"), "const REELS = " + JSON.stringify(REELS) + ";\n"); console.log(`reels: ${REELS.length}`); }
const rel = d => fs.readdirSync(src("reels/" + d)).sort().map(f => `reels/${d}/${f}`), RFILES = [...rel("fonts"), ...rel("img")];
{ const f = out("index.html"), g = out("reels/index.html"); fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace("__REELS__", JSON.stringify(JSON.parse(read("reels/reels.json")).map(r => r.id)))); fs.writeFileSync(g, fs.readFileSync(g, "utf8").replace("__CANON__", SITE ? `<link rel="canonical" href="${SITE}/">\n` : "")); }
const hash = crypto.createHash("sha1").update(fs.readdirSync(src(".")).filter(f => !["audio", "video", "img", "reels"].includes(f)).map(f => fs.readFileSync(src(f))).concat([...RFILES, "reels/index.html", "reels/reels.css", "reels/reels.js", "reels/scenes.js", "reels/reels.json", "stories.js"].map(f => fs.readFileSync(src(f))), Buffer.from(JSON.stringify([AUDIO, VIDEO]))).reduce((a, b) => Buffer.concat([a, b]))).digest("hex").slice(0, 8);
fs.writeFileSync(out("sw.js"), read("sw.js").replace("__V__", hash).replace("__RFILES__", RFILES.map(f => JSON.stringify(f)).join(", ")));

/* one real page per idea, so Google and WhatsApp previews can read them */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
for (const i of IDEAS) { const c = i.en, rel = IDEAS.filter(x => x.topic === i.topic && x.id !== i.id).slice(0, 3);
  fs.writeFileSync(out(`idea/${i.id}.html`), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(c.hook)} | Gyan Scroll</title><meta name="description" content="${esc(c.idea.slice(0, 155))}"><meta property="og:title" content="${esc(c.hook)}"><meta property="og:description" content="${esc(c.idea.slice(0, 155))}"><meta property="og:type" content="article">${SITE ? `<link rel="canonical" href="${SITE}/idea/${i.id}.html"><meta property="og:url" content="${SITE}/idea/${i.id}.html"><meta property="og:image" content="${SITE}/${VIDEO.en[i.id] ? `video/en/${i.id}.jpg` : "icon-512.png"}">` : ""}<link rel="icon" href="../icon.svg"><link rel="stylesheet" href="../style.css"><style>body{display:block;overflow:auto;background:var(--paper)}main{max-width:620px;margin:0 auto;padding:28px 22px 60px}h1{font-size:clamp(40px,10vw,64px);margin:18px 0}h2{font-size:26px;margin:28px 0 8px;color:var(--ink)}a{color:var(--ink);font-weight:700}.main{display:grid;place-items:center;text-decoration:none;color:var(--paper);margin:32px 0}li{margin:8px 0}</style></head><body class="t-${i.topic}"><main class="card on" style="height:auto;display:block;overflow:visible"><a href="../">Gyan Scroll</a><h1>${esc(c.hook)}</h1>${VIDEO.en[i.id] ? `<video controls playsinline preload="none" poster="../video/en/${i.id}.jpg" src="../video/en/${i.id}.mp4" style="display:block;width:min(100%,400px);aspect-ratio:9/16"></video>` : ART(i.art)}<h2>The idea</h2><p class="lead">${esc(c.idea)}</p><h2>In real life</h2><p>${esc(c.eg)}</p><h2>Try it</h2><p>${esc(c.try)}</p><h2>From</h2><p>${esc(i.src.title)}, ${esc(i.src.author)}, ${esc(i.src.year)}</p><a class="main" href="../#/i/${i.id}">Open in Gyan Scroll</a><h2>More like this</h2><ul>${rel.map(r => `<li><a href="${r.id}.html">${esc(r.en.hook)}</a></li>`).join("")}</ul></main></body></html>`); }
if (SITE) { fs.writeFileSync(out("sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITE}/</loc></url><url><loc>${SITE}/ideas.html</loc></url>${IDEAS.map(i => `<url><loc>${SITE}/idea/${i.id}.html</loc></url>`).join("")}</urlset>`); fs.writeFileSync(out("robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`); }

/* a plain page that links to every idea */
const names = { mind: "Mind", money: "Money", work: "Work", people: "People", life: "Life", world: "World" };
fs.writeFileSync(out("ideas.html"), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>All ideas | Gyan Scroll</title><meta name="description" content="${IDEAS.length} short ideas from classic books and research, sorted by topic."><link rel="icon" href="icon.svg"><link rel="stylesheet" href="style.css"><style>body{display:block;overflow:auto}main{max-width:1080px;margin:0 auto;padding:28px 22px 60px}h1{font-size:clamp(44px,8vw,72px);margin:18px 0}h2{font-size:32px;margin:36px 0 12px}.tiles a{display:block;height:100%;background:var(--paper);color:var(--ink);padding:15px 16px;text-decoration:none}</style></head><body><main><a class="link" href="./">Gyan Scroll</a><h1>All ${IDEAS.length} ideas</h1>${topics.map(tp => `<h2>${names[tp]}</h2><ul class="tiles">${IDEAS.filter(i => i.topic === tp).map(i => `<li><a class="t-${tp}" href="idea/${i.id}.html"><strong>${esc(i.en.hook)}</strong><span>${esc(i.src.author)}, ${esc(i.src.title)}</span></a></li>`).join("")}</ul>`).join("")}</main></body></html>`);

/* optional single-file version for previews: node build.mjs <url> --single <file> */
const s = process.argv.indexOf("--single");
if (s > 0) { 
  fs.writeFileSync(process.argv[s + 1], `<title>Gyan Scroll</title><meta name="claude:search" content="A swipeable learning feed. Read short ideas from classic books and research on coloured cards with small diagrams, answer recall questions, listen to cards read aloud, and save favourites. Works in English and Hinglish. Similar to Deepstash or a TikTok for learning."><meta name="claude:viewport-fit-sides" content="cover"><style>${read("style.css").replace(/url\("(reels\/fonts\/[^"]+)"\)/g, (_, f) => `url("data:font/woff2;base64,${fs.readFileSync(src(f)).toString("base64")}")`)}</style><main id="app"></main><nav id="nav" aria-label="Main"></nav><dialog id="sheet"></dialog><div id="toast" role="status"></div><script>window.PREVIEW=true;const AUDIO={},VIDEO={};</script><script>${["ideas-1.js", "ideas-2.js", "ideas-3.js", "ideas-4.js", "ideas-5.js", "ideas-6.js", "ideas.js", "stories.js", "count.js", "art.js", "app.js"].map(read).join("\n")}</script>`); }
console.log(`${IDEAS.length} ideas checked, site written to docs/${SITE ? " for " + SITE : " (no site URL given, so no sitemap)"}`);
