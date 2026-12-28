"use strict";
/* Full-screen reels: four captions over a moving scene, then swipe up. */
const T = {
  en: { reels: "Reels", today: "Today", stories: "Stories", library: "Library", you: "You", sound: "Sound", on: "Sound on", off: "Sound off", tapSound: "Tap for sound", save: "Save", saved: "Saved", share: "Share", up: "Swipe up", more: "Read more", other: "Hinglish", next: "Next caption", of: (a, b) => `${a} of ${b}`,
    idea: "The idea", eg: "In real life", try: "Try it", from: "From", point: "The point", why: "What's behind it", full: "Read the full story", close: "Close", copied: "Link copied", endT: "Those are all the reels so far", endB: "Today's set has more ideas to read or listen to. Or stop here, that is fine too.", again: "Watch again", all: "Open today's set",
    ev: { s: "Well supported by research", m: "Evidence is mixed", c: "Classic thought, not a tested claim", h: "Historical record" } },
  hi: { reels: "Reels", today: "Aaj", stories: "Kahani", library: "Library", you: "Tum", sound: "Sound", on: "Sound on", off: "Sound off", tapSound: "Sound ke liye tap karo", save: "Save", saved: "Saved", share: "Share", up: "Upar swipe karo", more: "Aur padho", other: "English", next: "Agli line", of: (a, b) => `${b} mein se ${a}`,
    idea: "Baat kya hai", eg: "Asli zindagi mein", try: "Karke dekho", from: "Kahan se", point: "Matlab kya hai", why: "Iske peeche kya hai", full: "Poori kahani padho", close: "Band karo", copied: "Link copy ho gaya", endT: "Abhi itne hi reels hain", endB: "Aaj ke set mein padhne aur sunne ke liye aur ideas hain. Ya yahin ruk jao, woh bhi theek hai.", again: "Phir se dekho", all: "Aaj ka set kholo",
    ev: { s: "Research ka achha support hai", m: "Research pakki nahi hai", c: "Purani soch hai, research se test nahi hui", h: "Sach mein hua tha" } },
};
/* where the ground of each scene sits (it must stay above the captions), and what each caption changes */
const PLAY = {
  tree: { base: 990, at: k => ({ grow: k ? "scale(1.1)" : "scale(.55)", m1: k ? 0 : 1, m2: k ? 1 : 0 }) },
  drive: { base: 800, at: k => ({ car: k ? "translate(84px,-46px) scale(.2)" : "none", sign: k ? 1 : 0, anger: k ? 0 : 1, brow: k ? "translateY(-4px)" : "rotate(-7deg) translate(2px,5px)" }) },
  fox: { base: 1080, at: k => ({ leap: k ? "none" : "leap 5s ease-in-out infinite", look: k ? "rotate(9deg)" : "rotate(-27deg)", open: k === 1 ? 0 : 1, shut: k === 1 ? 1 : 0 }) },
};
const KEY = "gyan-scroll-1", read = (k, d) => { try { return Object.assign(d, JSON.parse(localStorage.getItem(k) || "{}")); } catch (e) { return d; } }, write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const mine = read("gyan-scroll-reels", { saved: [], seen: [], heard: false });
let S = {}; const change = f => { S = Object.assign({ hits: {}, seen: {}, days: {}, saved: [] }, read(KEY, {})); f(); write(KEY, S); }; // always starts from what is saved, because the app uses it too
const { count, countOnce, countVisit } = counts(() => S, () => {}); // see ../count.js
let lang = read(KEY, {}).lang === "hi" ? "hi" : "en", loud = false, cur = -1, k = 0, timer = 0, sheetOpen = false;
const $ = (s, r = document) => r.querySelector(s), t = x => T[lang][x], esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const feed = $("#feed"), dlg = $("#more"), still = matchMedia("(prefers-reduced-motion: reduce)"), voice = new Audio(); voice.preload = "auto";
const I = { on: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>', off: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/>', save: '<path class="fill" d="M6.500 4h11v16l-5.500-4-5.500 4z"/>', share: '<path d="M21 3L10.500 13.500M21 3l-6.500 18-4-7.500L3 9.500z"/>', up: '<path stroke-width="2.600" d="M12 20V5M5.500 11.500L12 5l6.500 6.500"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>' };
const svg = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

function draw() {
  document.documentElement.lang = lang === "hi" ? "hi-Latn" : "en";
  feed.innerHTML = REELS.map((r, i) => `<section class="reel" data-i="${i}" aria-label="${esc(r[lang][0])}"><div class="push"><div class="stage" style="${Object.entries(PLAY[r.scene].at(0)).map(([p, v]) => `--${p}:${v}`).join(";")}">${SCENES[r.scene]}</div></div><div class="shade"></div><button class="tap" data-a="tap" aria-label="${t("next")}"></button>
    <div class="bars">${r[lang].map(() => "<i></i>").join("")}</div><div class="top"><span>${t("of")(i + 1, REELS.length)}</span><button data-a="lang">${t("other")}</button></div>
    <div class="cap"><h2 aria-live="polite"></h2><div class="row"></div></div>
    <div class="rail"><button data-a="sound"></button><button data-a="save"></button><button data-a="share">${svg("share")}<span>${t("share")}</span></button></div></section>`).join("") +
    `<section class="reel end" data-i="${REELS.length}"><h2>${t("endT")}</h2><p>${t("endB")}</p><a class="big" href="../#/today">${t("all")}</a><button class="big alt" data-a="again">${t("again")}</button></section>`;
  $("#nav").innerHTML = `<a href="./" aria-current="page">${t("reels")}</a><a href="../#/today">${t("today")}</a><a href="../#/stories">${t("stories")}</a><a href="../#/library">${t("library")}</a><a href="../#/you">${t("you")}</a>`;
  fit(); REELS.forEach((_, i) => { caption(i, 0); buttons(i); });
}
const box = i => feed.children[i];
/* fill the screen, then slide the picture up on short phones so the captions never cover the subject */
function fit() {
  const w = feed.clientWidth, h = feed.clientHeight, s = Math.max(w / 780, h / 1688), x = (w - 780 * s) / 2, spare = 1688 * s - h;
  REELS.forEach((r, i) => { const y = -Math.min(spare, Math.max(0, PLAY[r.scene].base * s - (h - 268))); $(".stage", box(i)).style.transform = `translate(${x}px,${y}px) scale(${s})`; });
}
function load(i) { const b = box(i); if (b) b.querySelectorAll("img[data-src]").forEach(m => { m.src = m.dataset.src; m.removeAttribute("data-src"); }); }
function caption(i, n) {
  const r = REELS[i], b = box(i), last = n === r[lang].length - 1, h = $("h2", b), v = PLAY[r.scene].at(n);
  for (const p in v) $(".stage", b).style.setProperty("--" + p, v[p]);
  if (h.textContent !== r[lang][n]) { h.textContent = r[lang][n]; h.classList.remove("in"); void h.offsetWidth; h.classList.add("in"); }
  b.querySelectorAll(".bars i").forEach((x, j) => x.classList.toggle("done", j <= n));
  if (last && i === cur) watched(r);
  $(".row", b).innerHTML = (last ? `<button class="up" data-a="up">${svg("up")}${t("up")}</button>` : `<span>${esc(r.src[lang])}</span>`) + `<button class="rm" data-a="more">${t("more")}</button>`;
}
function watched(r) { // the last line was reached: it counts as read, like an idea opened in the app
  if (!mine.seen.includes(r.id)) { mine.seen.push(r.id); write("gyan-scroll-reels", mine); }
  change(() => { countOnce("reel-finished", "day"); if (r.story) return; const d = new Date(); d.setHours(24, 0, 0, 0); if (!S.seen[r.id]) { if (S.set) S.set.items = S.set.items.filter((x, n) => n < S.set.pos || x.k !== "idea" || x.id !== r.id); /* not again in today's set */ S.seen[r.id] = { box: 0, due: d.getTime(), ok: 0, n: 0 }; S.days[today()] = (S.days[today()] || 0) + 1; } S.seen[r.id].ts = Date.now(); });
}
function buttons(i) {
  const b = box(i), s = $("[data-a=sound]", b), v = $("[data-a=save]", b), has = mine.saved.includes(REELS[i].id);
  s.setAttribute("aria-pressed", loud); s.setAttribute("aria-label", t(loud ? "on" : "off")); s.innerHTML = svg(loud ? "on" : "off") + `<span>${t("sound")}</span>`;
  v.setAttribute("aria-pressed", has); v.innerHTML = svg("save") + `<span>${t(has ? "saved" : "save")}</span>`;
  const old = $(".hint", b); if (old) old.remove();
  if (!loud && !mine.heard && i === 0) b.insertAdjacentHTML("beforeend", `<button class="hint" data-a="sound">${t("tapSound")}</button>`);
}
/* captions follow the voice when sound is on, and a reading-speed timer when it is off */
const idle = () => sheetOpen || document.hidden || cur < 0 || cur >= REELS.length;
function run() {
  clearTimeout(timer); if (idle()) return voice.pause();
  const r = REELS[cur];
  if (loud) { voice.play().catch(() => { loud = false; REELS.forEach((_, i) => buttons(i)); run(); }); return; }
  voice.pause(); if (still.matches || k >= r[lang].length - 1) return;
  timer = setTimeout(() => step(k + 1), 1700 + r[lang][k].length * 45);
}
function cue() { const r = REELS[cur], src = `audio/${r.id}-${lang}.mp3`; if (voice.dataset.src !== src) { voice.dataset.src = src; voice.src = src; } const at = r.t[lang][k]; try { voice.currentTime = at; } catch (e) {} if (voice.readyState < 1) voice.addEventListener("loadedmetadata", () => { voice.currentTime = at; }, { once: true }); }
function step(n) { k = n; caption(cur, k); if (loud) cue(); run(); }
voice.addEventListener("timeupdate", () => {
  if (!loud || idle() || voice.paused || voice.seeking) return; const ts = REELS[cur].t[lang]; let n = 0; ts.forEach((x, j) => { if (voice.currentTime >= x - .05) n = j; }); if (n > k) { k = n; caption(cur, k); }
});
function show(i) {
  if (i === cur) return; const old = box(cur); if (old) { old.classList.remove("on"); if (cur < REELS.length) caption(cur, 0); }
  cur = i; k = 0; box(i).classList.add("on"); load(i); load(i + 1); clearTimeout(timer); voice.pause();
  if (i) change(() => { countOnce("started", "ever"); countOnce("started-" + lang, "ever"); });
  if (i === REELS.length) change(() => count("reels-finished"));
  if (i < REELS.length) { history.replaceState(null, "", "#" + REELS[i].id); step(0); }
}
const go = (i, how = "smooth") => box(i) && feed.scrollTo({ top: i * feed.clientHeight, behavior: still.matches ? "auto" : how });
function toast(m) { const e = $("#toast"); e.textContent = m; e.classList.add("show"); setTimeout(() => e.classList.remove("show"), 1800); }
function more() {
  const r = REELS[cur], c = r.about[lang], h = (a, b) => b ? `<h3>${a}</h3><p>${esc(b)}</p>` : "";
  dlg.innerHTML = `<div class="sheet" tabindex="-1"><button class="x" data-a="close" aria-label="${t("close")}">${svg("x")}</button>` + (r.story
    ? `<h2>${esc(c.title)}</h2>${h(t("point"), c.point)}${h(t("why"), c.why)}${h(t("try"), c.try)}<h3>${t("from")}</h3><p class="from">${esc(r.about.src)}</p><p style="margin-top:18px"><a href="../#/s/${r.id}">${t("full")}</a></p>`
    : `<h2>${esc(c.hook)}</h2><p class="ev">${t("ev")[r.about.ev]}</p>${h(t("idea"), c.idea)}${h(t("eg"), c.eg)}${h(t("try"), c.try)}<h3>${t("from")}</h3><p class="from">${esc(r.about.src.title)}, ${esc(r.about.src.author)}, ${esc(r.about.src.year)}</p>`) + "</div>";
  sheetOpen = true; dlg.showModal(); $(".sheet", dlg).focus({ preventScroll: true }); run();
}
dlg.addEventListener("close", () => { sheetOpen = false; run(); });
dlg.addEventListener("click", e => { if (e.target === dlg || e.target.closest("[data-a=close]")) dlg.close(); });
const act = {
  tap(e) { const n = REELS[cur][lang].length, back = e.clientX && e.clientX - feed.getBoundingClientRect().left < feed.clientWidth * .28; if (back) step(Math.max(0, k - 1)); else if (k < n - 1) step(k + 1); else go(cur + 1); },
  up() { go(cur + 1); }, again() { go(0, "auto"); }, more,
  sound() { loud = !loud; mine.heard = true; write("gyan-scroll-reels", mine); if (loud) cue(); REELS.forEach((_, i) => buttons(i)); run(); },
  save() {
    const r = REELS[cur], has = mine.saved.includes(r.id); mine.saved = has ? mine.saved.filter(x => x !== r.id) : [...mine.saved, r.id]; write("gyan-scroll-reels", mine);
    if (!r.story) { change(() => { const l = S.saved.filter(x => x !== r.id); S.saved = has ? l : [...l, r.id]; }); } // also shows in the Library
    buttons(cur);
  },
  async share() { change(() => countOnce("shares", "day")); const r = REELS[cur], url = location.href.split("#")[0] + "#" + r.id, text = r[lang].slice(0, 2).join(" "); try { if (navigator.share) await navigator.share({ title: "Gyan Scroll", text, url }); else { await navigator.clipboard.writeText(text + " " + url); toast(t("copied")); } } catch (e) {} },
  lang() { const i = cur; lang = lang === "en" ? "hi" : "en"; change(() => { S.lang = lang; }); voice.pause(); draw(); cur = -1; go(i, "auto"); show(i); },
};
document.addEventListener("click", e => { const b = e.target.closest("#app [data-a]"); if (b) act[b.dataset.a](e); });
document.addEventListener("keydown", e => {
  if (dlg.open || e.metaKey || e.ctrlKey) return;
  if (e.key === "ArrowDown") { e.preventDefault(); go(cur + 1); } else if (e.key === "ArrowUp") { e.preventDefault(); go(cur - 1); }
  else if (cur < REELS.length && e.key === "ArrowRight") step(Math.min(REELS[cur][lang].length - 1, k + 1)); else if (cur < REELS.length && e.key === "ArrowLeft") step(Math.max(0, k - 1));
});
feed.addEventListener("scroll", () => { const i = Math.round(feed.scrollTop / feed.clientHeight); if (i !== cur && box(i)) show(i); }, { passive: true });
document.addEventListener("visibilitychange", run);
let was = 0; new ResizeObserver(() => { const h = feed.clientHeight; if (!h) return; fit(); if (was && h !== was && cur > 0) feed.scrollTop = cur * h; was = h; }).observe(feed);
change(() => { S.started = true; countVisit(); countOnce("reel-watchers", "day"); }); // no welcome screen after this page
draw(); { let i = REELS.findIndex(r => "#" + r.id === location.hash); if (i < 0) i = Math.max(0, REELS.findIndex(r => !mine.seen.includes(r.id))); if (i) go(i, "auto"); show(i); }
window.addEventListener("hashchange", () => { const i = REELS.findIndex(r => "#" + r.id === location.hash); if (i >= 0 && i !== cur) go(i); });
window.addEventListener("pageshow", e => { if (e.persisted) location.reload(); });
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("../sw.js").catch(() => {});
