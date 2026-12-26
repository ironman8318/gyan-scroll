const CONFIG = {
  name: "Gyan Scroll",
  amazonTag: "",            // your Amazon Associates India tag, e.g. "gyanscroll-21". Empty = plain links.
  recallDays: [1, 3, 7, 21, 60],
  // Anonymous totals only, e.g. "sets finished: 41". No names, ids or cookies are sent. Set to "" to switch off.
  counter: "https://abacus.jasoncameron.dev/hit/gyan-scroll-8318/",
};
const TOPICS = {
  mind: { en: "Mind", hi: "Dimaag" }, money: { en: "Money", hi: "Paisa" }, work: { en: "Work", hi: "Kaam" },
  people: { en: "People", hi: "Log" }, life: { en: "Life", hi: "Zindagi" }, world: { en: "World", hi: "Duniya" },
};
const UI = {
  en: { play: "Play video", soundOn: "Sound on", soundOff: "Tap for sound", why: "Why it works", again: "Watch again", stories: "Stories", read: "Read", watch: "Watch", tapOn: "Tap to go on", guess: "What do you think?", point: "The point", behind: "What's behind it", tonight: "Try it", srcs: "Sources", nextStory: "Next story", done: "Read", allStories: "All stories", storiesB: "Old fables, told one tap at a time, with what psychology says about them.", back: "Go back", reels: "Reels", reelsT: "That's every reel so far", reelsB: "Today's set has more ideas to read, listen to and test yourself on.", reelsGo: "Open today's set", today: "Today", library: "Library", you: "You", listen: "Listen", stop: "Stop", save: "Save", saved: "Saved", share: "Share",
    idea: "The idea", eg: "In real life", try: "Try it", from: "From", find: "Find this book", findRead: "Read more: ", swipe: "Swipe left for the idea", swipeUp: "Swipe up for the next one",
    ev: { s: "Well supported by research", m: "Evidence is mixed", c: "Classic thought, not a tested claim", h: "Historical record" },
    recall: "Do you remember?", right: "Yes.", wrong: "Not quite.", reread: "Reread the idea", next: "Next",
    doneT: "That's today's set", doneB: "You can close this now. These ideas will come back as questions, tomorrow and later, so they stay with you.", more: "Do one more set", learned: "What you covered",
    search: "Search ideas", all: "All", savedOnly: "Saved", videos: "Videos", none: "Nothing matches. Try another word or topic.", noneSaved: "Nothing saved yet. Tap Save on any idea to keep it here.",
    met: "ideas read", hold: "ideas you can recall", due: "to review now", week: "Last 7 days", settings: "Settings", lang: "Language", size: "Ideas in a set", topics: "Topics", reset: "Delete my progress", resetQ: "Delete all progress and saved ideas on this device?", local: "Progress is stored only on this device. The site counts totals, such as visits, but never who you are.",
    w1: "Scroll something worth remembering", w2: "Short ideas from classic books and real research. A set takes a few minutes, then it ends.", promise: "No sign-up, no questions, no payment.", allIdeas: "All ideas", close: "Close", copied: "Link copied", novoice: "This browser has no voice for reading aloud.", keepOne: "Keep at least one topic.", q: "Question", of: "of" },
  hi: { play: "Video chalao", soundOn: "Sound on", soundOff: "Sound ke liye tap karo", why: "Kyun kaam karta hai", again: "Phir se dekho", stories: "Kahani", read: "Padho", watch: "Dekho", tapOn: "Aage ke liye tap karo", guess: "Tumhe kya lagta hai?", point: "Matlab kya hai", behind: "Iske peeche kya hai", tonight: "Karke dekho", srcs: "Kahan se", nextStory: "Agli kahani", done: "Padh li", allStories: "Saari kahaniyan", storiesB: "Purani kahaniyan, ek ek tap mein, aur psychology unke baare mein kya kehti hai.", back: "Peeche", reels: "Reels", reelsT: "Abhi itne hi reels hain", reelsB: "Aaj ke set mein padhne, sunne aur khud ko test karne ke liye aur ideas hain.", reelsGo: "Aaj ka set kholo", today: "Aaj", library: "Library", you: "Tum", listen: "Suno", stop: "Roko", save: "Save", saved: "Saved", share: "Share",
    idea: "Baat kya hai", eg: "Asli zindagi mein", try: "Karke dekho", from: "Kahan se", find: "Yeh kitaab dhoondho", findRead: "Aur padho: ", swipe: "Idea ke liye left swipe karo", swipeUp: "Agle ke liye upar swipe karo",
    ev: { s: "Research ka achha support hai", m: "Saboot mile jule hain", c: "Puraani soch, tested claim nahi", h: "Itihaas mein darj" },
    recall: "Yaad hai?", right: "Bilkul.", wrong: "Nahi, yeh nahi.", reread: "Idea dobara padho", next: "Aage",
    doneT: "Aaj ka set poora", doneB: "Ab ise band kar sakte ho. Yeh ideas kal aur baad mein sawaal bankar lautenge, taaki yaad rahein.", more: "Ek set aur karo", learned: "Aaj kya dekha",
    search: "Ideas dhoondho", all: "Sab", savedOnly: "Saved", videos: "Videos", none: "Kuch nahi mila. Doosra shabd ya topic try karo.", noneSaved: "Abhi kuch save nahi kiya. Kisi bhi idea par Save dabao.",
    met: "ideas padhe", hold: "ideas yaad hain", due: "abhi dohraane hain", week: "Pichhle 7 din", settings: "Settings", lang: "Bhaasha", size: "Ek set mein ideas", topics: "Topics", reset: "Meri progress delete karo", resetQ: "Is device se saari progress aur saved ideas delete karein?", local: "Progress sirf isi device par rehti hai. Site sirf total ginti hai, jaise visits, yeh kabhi nahi ki tum kaun ho.",
    w1: "Kuch aisa scroll karo jo yaad rahe", w2: "Classic kitaabon aur asli research ke chhote ideas. Ek set kuch minute ka hai, phir khatam.", promise: "No sign-up, no questions, no payment.", allIdeas: "Saare ideas", close: "Band karo", copied: "Link copy ho gaya", novoice: "Is browser mein padhkar sunane wali awaaz nahi hai.", keepOne: "Kam se kam ek topic rakho.", q: "Sawaal", of: "/" },
};

/* ---------- state ---------- */
const KEY = "gyan-scroll-1", DAY = 864e5;
const fresh = () => ({ lang: "en", topics: Object.keys(TOPICS), size: 5, sound: true, watched: {}, read: {}, started: false, first: "", hits: {}, seen: {}, saved: [], days: {}, set: null });
let S = fresh();
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const byId = Object.fromEntries(IDEAS.map(i => [i.id, i]));
const t = k => UI[S.lang][k];
const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const midnight = n => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d.getTime(); };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const dueIds = () => Object.keys(S.seen).filter(id => byId[id] && S.seen[id].due <= Date.now()).sort((a, b) => S.seen[a].due - S.seen[b].due);

/* A set: new ideas, spread over the chosen topics, with recall questions mixed in. It always ends. */
function buildSet() {
  const pools = shuffle(S.topics).map(tp => shuffle(IDEAS.filter(i => i.topic === tp && !S.seen[i.id])));
  const ideas = [];
  while (ideas.length < S.size && pools.some(p => p.length)) for (const p of pools) if (p.length && ideas.length < S.size) ideas.push(p.pop().id);
  if (ideas.length < S.size) // library finished: bring back the ones read longest ago
    ideas.push(...IDEAS.filter(i => S.topics.includes(i.topic) && !ideas.includes(i.id)).sort((a, b) => (S.seen[a.id]?.ts || 0) - (S.seen[b.id]?.ts || 0)).slice(0, S.size - ideas.length).map(i => i.id));
  const vids = shuffle(IDEAS.filter(i => S.topics.includes(i.topic) && !S.watched[i.id] && hasVideo(i.id))).slice(0, Math.min(3, Math.ceil(S.size / 2))).map(i => i.id);
  if (vids.length) { const rest = ideas.filter(id => !vids.includes(id) && !hasVideo(id)); ideas.length = 0; while (ideas.length < S.size && (vids.length || rest.length)) { if (vids.length) ideas.push(vids.shift()); if (rest.length && ideas.length < S.size) ideas.push(rest.shift()); } }
  const old = dueIds().filter(id => !ideas.includes(id)).slice(0, Math.ceil(S.size / 2));
  const items = [];
  ideas.forEach((id, n) => {
    items.push({ k: "idea", id });
    if (old.length) items.push({ k: "quiz", id: old.shift() });
    if (n >= 2 && n % 2 === 0) items.push({ k: "quiz", id: ideas[n - 2] });
  });
  old.forEach(id => items.push({ k: "quiz", id }));
  S.set = { date: today(), items, pos: 0, reels: 1 };
  persist();
}
function markSeen(id) {
  if (!S.seen[id]) { S.seen[id] = { box: 0, due: midnight(1), ok: 0, n: 0 }; S.days[today()] = (S.days[today()] || 0) + 1; }
  if (hasVideo(id)) S.watched[id] = 1;
  S.seen[id].ts = Date.now(); persist();
}
function grade(id, ok) {
  const r = S.seen[id] || (S.seen[id] = { box: 0, ok: 0, n: 0 });
  const wasDue = !r.due || r.due <= Date.now();
  r.n++; if (ok) r.ok++;
  if (!ok) { r.box = 0; r.due = midnight(1); r.miss = 1; }
  else { r.miss = 0; if (wasDue) r.box = Math.min(r.box + 1, CONFIG.recallDays.length - 1); r.due = midnight(CONFIG.recallDays[r.box]); }
  persist();
}
const canRecall = id => S.seen[id] && S.seen[id].ok > 0 && !S.seen[id].miss;

/* ---------- anonymous totals ---------- */
const counting = CONFIG.counter && !window.PREVIEW && location.protocol === "https:" && !navigator.globalPrivacyControl && navigator.doNotTrack !== "1";
const count = key => { if (counting) fetch(CONFIG.counter + key, { mode: "cors", credentials: "omit", referrerPolicy: "no-referrer" }).catch(() => {}); };
function countOnce(key, every) { // every: "day" = once a day on this device, "ever" = once on this device
  const stamp = every === "day" ? today() : "ever"; if (S.hits[key] === stamp) return; S.hits[key] = stamp; persist(); count(key);
}
function countVisit() {
  const d = today(); if (S.hits.visits === d) return;
  if (!S.first) { S.first = d; countOnce("people", "ever"); }
  countOnce("visits", "day"); count("visits-" + d);
  const age = Math.round((new Date(d + "T12:00") - new Date(S.first + "T12:00")) / DAY);
  if (age === 1) countOnce("back-next-day", "ever");
  if (age >= 7 && age <= 13) countOnce("back-next-week", "ever");
}

/* ---------- cards ---------- */
const icon = { listen: "M4 9v6h4l5 4V5L8 9H4zM16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12", stop: "M6 6h12v12H6z", save: "M6 4h12v16l-6-4-6 4z", play: "M7 4l13 8-13 8z", sound: "M4 9v6h4l5 4V5L8 9H4zM16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12", mute: "M4 9v6h4l5 4V5L8 9H4zM16.5 9.5l5 5M21.5 9.5l-5 5", share: "M12 15V4M8 8l4-4 4 4M5 13v7h14v-7", close: "M6 6l12 12M18 6L6 18" };
const I = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${icon[n]}"/></svg>`;
const sentences = s => (s.match(/(?:[^.!?]|\.(?=\d))+[.!?]+["”]?\s*|[^.!?]+$/g) || [s]).reduce((a, x) => { // keep "₹4.5" and tiny fragments together
  if (a.length && a[a.length - 1].trim().length < 12) a[a.length - 1] += x; else a.push(x); return a; }, []);
const say = s => sentences(s).map(x => `<span class="s">${esc(x)}</span>`).join("");
const amazon = q => "https://www.amazon.in/s?k=" + encodeURIComponent(q) + (CONFIG.amazonTag ? "&tag=" + CONFIG.amazonTag : "");

const videoLang = id => window.PREVIEW ? "" : (VIDEO[S.lang] || {})[id] ? S.lang : VIDEO.en[id] ? "en" : ""; // English until a Hinglish one exists
const hasVideo = id => !!videoLang(id);
function ideaCard(id) {
  const i = byId[id], c = i[S.lang], sv = S.saved.includes(id), s = i.src, v = hasVideo(id);
  return `<article class="card idea t-${i.topic}${v ? " vid" : ""}" data-k="idea" data-id="${id}">
    <div class="panels" tabindex="0" aria-label="${esc(c.hook)}">
      ${v ? `<section class="panel first"><video playsinline preload="none" poster="video/${videoLang(id)}/${id}.jpg" data-src="video/${videoLang(id)}/${id}.mp4" aria-label="${esc(c.hook)}"></video><button class="play" data-a="vplay" aria-label="${t("play")}" hidden>${I("play")}</button><button class="snd" data-a="sound" aria-pressed="${S.sound}">${I(S.sound ? "sound" : "mute")}<span>${t(S.sound ? "soundOn" : "soundOff")}</span></button><h2 class="sr">${say(c.hook)}</h2><div class="fin" hidden><h2>${esc(c.hook)}</h2><h3>${t("why")}</h3><p>${esc(c.why)}</p><h3>${t("try")}</h3><p class="lead">${esc(c.try)}</p><div class="row"><button data-a="next">${t("next")}</button><button class="quiet" data-a="again">${t("again")}</button></div></div></section>` : `<section class="panel first"><div class="fig">${ART(i.art)}</div><h2>${say(c.hook)}</h2></section>`}
      <section class="panel"><h3>${t("idea")}</h3><p class="lead">${say(c.idea)}</p><h3>${t("eg")}</h3><p>${say(c.eg)}</p></section>
      <section class="panel"><h3>${t("try")}</h3><p class="lead">${say(c.try)}</p>
        <div class="src"><h3>${t("from")}</h3><p><b>${esc(s.title)}</b><br>${esc(s.author)}, ${esc(s.year)}</p><p class="ev ev-${i.ev}">${t("ev")[i.ev]}</p>
        <a class="link" target="_blank" rel="noopener${CONFIG.amazonTag ? " sponsored" : ""}" href="${amazon(s.book || s.read)}">${s.book ? t("find") : t("findRead") + esc(s.read)}</a></div></section>
    </div>
    <footer><div class="pips" aria-hidden="true"><i class="on"></i><i></i><i></i><span class="hint">${t("swipe")}</span></div>
      <div class="acts"><button data-a="listen">${I("listen")}<span>${t("listen")}</span></button><button data-a="save" aria-pressed="${sv}">${I("save")}<span>${sv ? t("saved") : t("save")}</span></button><button data-a="share">${I("share")}<span>${t("share")}</span></button><button class="nx" data-a="next">${t("next")}</button></div></footer>
  </article>`;
}
function quizCard(item) {
  const i = byId[item.id], c = i[S.lang], order = item.order || (item.order = shuffle([0, 1, 2]));
  const done = item.pick != null;
  return `<article class="card quiz t-${i.topic}" data-k="quiz" data-id="${item.id}"><div class="qbody"><h3>${t("recall")}</h3><h2>${esc(c.q)}</h2>
    <div class="opts">${order.map(n => `<button data-a="pick" data-n="${n}" ${done ? "disabled" : ""} class="${done ? (n === c.a ? "good" : n === item.pick ? "bad" : "") : ""}">${esc(c.o[n])}</button>`).join("")}</div>
    <div class="why" role="status">${done ? why(i, item.pick) : ""}</div></div></article>`;
}
const why = (i, pick) => `<p><b>${pick === i[S.lang].a ? t("right") : t("wrong")}</b> ${esc(i[S.lang].why)}</p><div class="row"><button data-a="next">${t("next")}</button><button data-a="reread" class="quiet">${t("reread")}</button></div>`;
function endCard() {
  const ids = S.set.items.filter(x => x.k === "idea").map(x => x.id);
  return `<article class="card end" data-k="end"><div class="qbody"><h2>${t("doneT")}</h2><p class="lead">${t("doneB")}</p><h3>${t("learned")}</h3>
    <ul class="recap">${ids.map(id => `<li><button data-a="open" data-id="${id}" class="t-${byId[id].topic}">${esc(byId[id][S.lang].hook)}</button></li>`).join("")}</ul><button class="main" data-a="more">${t("more")}</button></div></article>`;
}

/* ---------- video cards: play when on screen, with sound if the browser allows it ---------- */
const calm = matchMedia("(prefers-reduced-motion: reduce)");
function playVideo(card, asked) {
  const v = $("video", card); if (!v) return; if (!v.dataset.ready) { v.dataset.ready = 1; if (!v.src) v.src = v.dataset.src; v.addEventListener("error", () => showPlay(card, true)); v.addEventListener("timeupdate", () => { if (v.duration && v.currentTime > v.duration * .8 && !v.dataset.done) { v.dataset.done = 1; countOnce("video-finished", "day"); } }); v.addEventListener("ended", () => setTimeout(() => { if (v.ended) showFin(card, true); }, 900)); }
  if ($(".fin", card) && !$(".fin", card).hidden) { if (!asked) return; showFin(card, false); v.currentTime = 0; }
  if (calm.matches && !asked) return showPlay(card, true);
  v.muted = !S.sound; showPlay(card, false); countOnce("video-watchers", "day");
  const p = v.play(); if (p) p.catch(e => { if (e.name === "AbortError") return; if (!v.muted) { v.muted = true; soundLabel(card, false); v.play().catch(() => showPlay(card, true)); } else showPlay(card, true); });
  soundLabel(card, !v.muted);
  const n = card.nextElementSibling && $("video", card.nextElementSibling); if (n && !n.src) { n.preload = "auto"; n.src = n.dataset.src; n.dataset.warm = 1; }
}
function stopVideo(card, keep) { const v = $("video", card); if (!v) return; const fin = $(".fin", card), over = fin && !fin.hidden; v.pause(); if (!keep) { if (v.readyState) v.currentTime = 0; showFin(card, false); } else if (!over) showPlay(card, true); }
const showFin = (card, yes) => { const f = $(".fin", card); if (!f) return; f.hidden = !yes; const s = $(".snd", card); if (s) s.hidden = yes; if (yes) showPlay(card, false); };
const showPlay = (card, yes) => { const b = $(".play", card); if (b) b.hidden = !yes; };
const soundLabel = (card, yes) => { const b = $(".snd", card); if (b) { b.setAttribute("aria-pressed", yes); b.innerHTML = I(yes ? "sound" : "mute") + `<span>${t(yes ? "soundOn" : "soundOff")}</span>`; } };

/* ---------- views ---------- */
let view = "today", io, dwell;
const app = $("#app");
function nav() {
  $("#nav").innerHTML = `<a class="brand" href="#/today">${CONFIG.name}</a>` + ["today", "reels", "stories", "library", "you"].map(v => `<a href="#/${v}" ${v === view ? 'aria-current="page"' : ""}>${t(v)}${v === "you" && dueIds().length ? `<b class="dot" aria-label="${dueIds().length} ${t("due")}"></b>` : ""}</a>`).join("");
  document.documentElement.lang = S.lang === "hi" ? "hi-Latn" : "en";
}
function render() {
  stopVoice(); $$("video").forEach(v => v.pause()); if (io) io.disconnect(); clearTimeout(dwell); ST = null;
  document.body.dataset.view = S.started ? view : "welcome";
  nav();
  if (!S.started) return welcome();
  ({ today: feed, reels, stories, library, you })[view]();
}
const topicPicker = () => `<div class="chips">${Object.entries(TOPICS).map(([k, v]) => `<button class="t-${k}" data-a="topic" data-t="${k}" aria-pressed="${S.topics.includes(k)}">${v[S.lang]}</button>`).join("")}</div>`;
const langPicker = () => `<div class="seg">${[["en", "English"], ["hi", "Hinglish"]].map(([k, v]) => `<button data-a="lang" data-l="${k}" aria-pressed="${S.lang === k}">${v}</button>`).join("")}</div>`;
function welcome() { // one tap to the first idea: language is the only choice, everything else lives in You
  app.innerHTML = `<div class="welcome"><div class="card on t-mind sample" aria-hidden="true">${ART(byId["forgetting-curve"].art)}</div><div class="say"><h1>${t("w1")}</h1><p class="lead">${t("w2")}</p><div class="go"><button class="main" data-a="start" data-l="en">Start in English</button><button class="main alt" data-a="start" data-l="hi">Hinglish mein shuru karo</button></div><p class="note">${t("promise")}</p></div></div>`;
}
function feed() {
  if (!S.set || S.set.date !== today() || !S.set.reels) buildSet(); // sets made before reels existed are made again
  const it = S.set.items;
  app.innerHTML = `<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${it.length}">${it.map(x => `<i class="${x.k}"></i>`).join("")}</div><div class="feed" id="feed">${it.map(x => x.k === "idea" ? ideaCard(x.id) : quizCard(x)).join("")}${endCard()}</div>`;
  const f = $("#feed"), cards = [...f.children];
  f.scrollTop = Math.min(S.set.pos, cards.length - 1) * f.clientHeight;
  io = new IntersectionObserver(es => es.forEach(e => {
    e.target.classList.toggle("on", e.isIntersecting); e.isIntersecting ? playVideo(e.target) : stopVideo(e.target);
    if (!e.isIntersecting) return;
    const n = cards.indexOf(e.target); S.set.pos = n; persist();
    const bar = $(".bar"); bar.setAttribute("aria-valuenow", n); [...bar.children].forEach((b, k) => b.classList.toggle("done", k <= n));
    if (e.target.dataset.k === "end" && !S.set.done) { S.set.done = true; persist(); count("sets-finished"); countOnce("people-finished", "ever"); }
    const tone = e.target.dataset.k === "quiz" ? "dark" : "light"; bar.dataset.tone = tone;
    clearTimeout(dwell); if (e.target.dataset.k === "idea") dwell = setTimeout(() => { markSeen(e.target.dataset.id); }, 2500); else nav();
  }), { root: f, threshold: .6 });
  cards.forEach(c => { io.observe(c); wirePanels(c); });
}
function reels() { // every video in one feed, the ones not watched yet first
  const ids = IDEAS.filter(i => hasVideo(i.id)).map(i => i.id).sort((a, b) => (S.watched[a] || 0) - (S.watched[b] || 0));
  app.innerHTML = `<div class="feed" id="feed">${ids.map(ideaCard).join("")}<article class="card end" data-k="end"><div class="qbody"><h2>${t("reelsT")}</h2><p class="lead">${t("reelsB")}</p><a class="main" href="#/today">${t("reelsGo")}</a></div></article></div>`;
  const f = $("#feed");
  io = new IntersectionObserver(es => es.forEach(e => { const c = e.target; c.classList.toggle("on", e.isIntersecting); if (!e.isIntersecting) return stopVideo(c); playVideo(c); clearTimeout(dwell); if (c.dataset.id) dwell = setTimeout(() => markSeen(c.dataset.id), 2500); }), { root: f, threshold: .6 });
  [...f.children].forEach(c => { io.observe(c); wirePanels(c); });
}
/* ---------- stories: one line per tap ---------- */
const storyPic = p => (window.PREVIEW && window.PICS ? PICS[p] : `img/stories/${p}.webp`);
const storyVideo = s => s.video && !window.PREVIEW;
function stories() {
  app.innerHTML = `<div class="page"><h1 class="ttl">${t("stories")}</h1><p class="lead">${t("storiesB")}</p><ul class="covers">${STORIES.map(s => { const c = s[S.lang]; return `<li class="p-${s.pal}"><a class="cv" href="#/s/${s.id}"><img src="${storyPic(s.cover)}" alt="" width="756" height="784"><strong>${esc(c.title)}</strong><span>${esc(c.sub)}</span></a><div class="row"><a class="go1" href="#/s/${s.id}">${S.read[s.id] ? t("done") + " ✓" : t("read")}</a>${storyVideo(s) ? `<a class="go1 alt" href="#/w/${s.id}">${t("watch")}</a>` : ""}</div></li>`; }).join("")}</ul></div>`;
}
let ST = null; // the open story: { s, n, picked }
function openStory(id) { const s = STORIES.find(x => x.id === id); ST = { s, n: 0 }; countOnce("story-readers", "day"); s[S.lang].beats.forEach(b => { const i = new Image(); i.src = storyPic(b.p); }); drawStory(); }
function drawStory() {
  const { s, n } = ST, c = s[S.lang], end = n >= c.beats.length, b = c.beats[n], pal = (b && b.pal) || (end ? c.beats[n - 1].pal : 0) || s.pal, ix = STORIES.indexOf(s), nx = STORIES[(ix + 1) % STORIES.length];
  const top = `<div class="sbar">${[...c.beats, 0].map((_, k) => `<i class="${k <= n ? "done" : ""}"></i>`).join("")}</div><a class="x" href="#/stories" aria-label="${t("close")}">${I("close")}</a>`;
  if (end) { S.read[s.id] = 1; persist(); countOnce("story-finished", "day"); }
  app.innerHTML = end ? `<article class="story p-${pal} fin2">${top}<div class="sbody"><h3>${t("point")}</h3><h2>${esc(c.point)}</h2><h3>${t("behind")}</h3><p>${esc(c.why)}</p><h3>${t("tonight")}</h3><p class="lead">${esc(c.try)}</p><div class="row"><a class="go1" href="#/s/${nx.id}">${t("nextStory")}</a>${storyVideo(s) ? `<a class="go1 alt" href="#/w/${s.id}">${t("watch")}</a>` : ""}<button class="go1 alt" data-a="sshare" data-id="${s.id}">${t("share")}</button></div><h3>${t("srcs")}</h3><p class="fine">${esc(s.src)}</p></div></article>`
    : `<article class="story p-${pal}" data-tap>${top}<div class="spic"><img src="${storyPic(b.p)}" alt=""></div><div class="stext" aria-live="polite"><p>${(n ? "" : "") + b.t.split(" ").map((w, k) => `<span style="--k:${k}">${esc(w)}</span>`).join(" ")}</p>${b.ask ? `<div class="sask">${b.ask.map((o, k) => `<button data-a="guess" data-n="${k}">${esc(o)}</button>`).join("")}</div>` : `<p class="stap">${n === 0 ? t("tapOn") : ""}</p>`}</div>${n ? `<button class="sback" data-a="sprev" aria-label="${t("back")}"></button>` : ""}<button class="sfwd" data-a="snext" aria-label="${t("next")}" ${b.ask ? "hidden" : ""}></button></article>`;
  const f = $(".sfwd"); if (f && !f.hidden) f.focus({ preventScroll: true });
}
function stepStory(d) { if (!ST) return; const m = ST.s[S.lang].beats.length; ST.n = Math.max(0, Math.min(m, ST.n + d)); drawStory(); }
function watchStory(id) {
  const s = STORIES.find(x => x.id === id), c = s[S.lang];
  app.innerHTML = `<article class="story watch p-${s.pal} card vid" data-id="${id}"><video playsinline preload="auto" poster="video/en/${id}.jpg" data-src="video/en/${id}.mp4" aria-label="${esc(c.title)}"></video><button class="play" data-a="vplay" aria-label="${t("play")}" hidden>${I("play")}</button><button class="snd" data-a="sound" aria-pressed="${S.sound}">${I("sound")}<span></span></button><a class="x" href="#/stories" aria-label="${t("close")}">${I("close")}</a><div class="fin" hidden><h3>${t("point")}</h3><h2>${esc(c.point)}</h2><h3>${t("tonight")}</h3><p class="lead">${esc(c.try)}</p><div class="row"><a class="go1" href="#/s/${id}">${t("read")}</a><button class="go1 alt" data-a="again">${t("again")}</button></div></div></article>`;
  const card = $(".watch"); $("video", card).addEventListener("ended", () => { S.read[id] = 1; persist(); }); playVideo(card);
}
function wirePanels(card) {
  const p = $(".panels", card); if (!p) return;
  let was = 0; p.addEventListener("scroll", () => { const n = Math.round(p.scrollLeft / p.clientWidth); if (n !== was) { was = n; card.classList.toggle("txt", n > 0); if (n) stopVideo(card, true); else if (speaking !== card) playVideo(card); } $$(".pips i", card).forEach((x, k) => x.classList.toggle("on", k === n)); $(".hint", card).textContent = n === 2 && card.closest("#feed") ? t("swipeUp") : n === 0 ? t("swipe") : ""; }, { passive: true });
}
let filter = { q: "", t: "all" };
function library() {
  app.innerHTML = `<div class="page"><input id="q" type="search" placeholder="${t("search")}" aria-label="${t("search")}" value="${esc(filter.q)}"><div class="chips"><button data-a="f" data-t="all" aria-pressed="${filter.t === "all"}">${t("all")}</button><button data-a="f" data-t="saved" aria-pressed="${filter.t === "saved"}">${t("savedOnly")}</button>${IDEAS.some(i => hasVideo(i.id)) ? `<button data-a="f" data-t="video" aria-pressed="${filter.t === "video"}">${t("videos")}</button>` : ""}${Object.entries(TOPICS).map(([k, v]) => `<button class="t-${k}" data-a="f" data-t="${k}" aria-pressed="${filter.t === k}">${v[S.lang]}</button>`).join("")}</div><div id="list"></div></div>`;
  $("#q").addEventListener("input", e => { filter.q = e.target.value; list(); }); list();
}
function list() {
  const q = filter.q.trim().toLowerCase();
  const r = IDEAS.filter(i => (filter.t === "all" || (filter.t === "saved" ? S.saved.includes(i.id) : filter.t === "video" ? hasVideo(i.id) : i.topic === filter.t)) && (!q || [i.en.hook, i.hi.hook, i.en.idea, i.src.title, i.src.author, i.src.read || "", i.id.replace(/-/g, " ")].join(" ").toLowerCase().includes(q)));
  $("#list").innerHTML = r.length ? `<ul class="tiles">${r.map(i => `<li><button data-a="open" data-id="${i.id}" class="t-${i.topic}"><strong>${esc(i[S.lang].hook)}</strong><span>${hasVideo(i.id) ? `<b class="v">Video</b> ` : ""}${esc(i.src.author)}, ${esc(i.src.title)}</span></button></li>`).join("")}</ul>` : `<p class="lead">${filter.t === "saved" && !q ? t("noneSaved") : t("none")}</p>`;
}
function you() {
  const ids = Object.keys(S.seen).filter(id => byId[id]), hold = ids.filter(canRecall).length, week = [...Array(7)].map((_, k) => { const d = new Date(); d.setDate(d.getDate() - 6 + k); return [d, S.days[today(d)] || 0]; }), mx = Math.max(5, ...week.map(w => w[1]));
  app.innerHTML = `<div class="page"><p class="big"><b>${hold}</b> ${t("hold")}</p><p class="lead">${ids.length} ${t("met")}, ${dueIds().length} ${t("due")}</p>
    <div class="shelf" aria-hidden="true">${IDEAS.map(i => `<i class="t-${i.topic} ${canRecall(i.id) ? "full" : S.seen[i.id] ? "half" : ""}"></i>`).join("")}</div>
    <h3>${t("week")}</h3><div class="week">${week.map(([d, n]) => `<div><b>${n || ""}</b><i style="height:${n / mx * 72 + 2}px"></i><span>${d.toLocaleDateString("en-IN", { weekday: "short" })}</span></div>`).join("")}</div>
    <h3>${t("lang")}</h3>${langPicker()}<h3>${t("size")}</h3><div class="seg">${[3, 5, 8].map(n => `<button data-a="size" data-n="${n}" aria-pressed="${S.size === n}">${n}</button>`).join("")}</div><h3>${t("topics")}</h3>${topicPicker()}
    <p class="note">${t("local")}</p><button class="quiet" data-a="reset">${t("reset")}</button></div>`;
}

/* ---------- single idea sheet ---------- */
const sheet = $("#sheet"); let lastFocus;
function openIdea(id) {
  if (!byId[id]) return; stopVoice(); lastFocus = document.activeElement;
  sheet.innerHTML = `<button class="x" data-a="close" aria-label="${t("close")}">${I("close")}</button>${ideaCard(id)}`;
  if (!sheet.open) sheet.showModal(); const c = $(".card", sheet); wirePanels(c); requestAnimationFrame(() => c.classList.add("on")); const under = $("#feed .card.on"); if (under) stopVideo(under, true); playVideo(c); markSeen(id);
}
sheet.addEventListener("close", () => { stopVoice(); $$("video", sheet).forEach(v => v.pause()); sheet.innerHTML = ""; const under = $("#feed .card.on:not(.txt)"); if (under) playVideo(under); if (location.hash.startsWith("#/i/")) try { history.replaceState(null, "", "#/" + view); } catch (e) {} if (lastFocus) lastFocus.focus(); if (view === "you") render(); });

/* ---------- voice: reads a card, highlights each sentence, then moves to the next card.
   Uses the recorded file when there is one (AUDIO, made by tools/voice.py), otherwise the phone's own voice. ---------- */
const synth = window.speechSynthesis, player = new Audio(); let run = 0, speaking = null; player.preload = "none";
const voice = () => { const v = synth.getVoices(), f = /female|heera|veena|neerja|raveena|samantha|zira|google/i; return v.find(x => x.lang === "en-IN" && f.test(x.name)) || v.find(x => /en[-_]IN/.test(x.lang)) || v.find(x => /^en/.test(x.lang)); };
function stopVoice() { run++; if (synth) synth.cancel(); player.onended = player.ontimeupdate = player.onerror = null; player.pause(); if (speaking) { $$(".s.now", speaking).forEach(x => x.classList.remove("now")); setListen(speaking, false); speaking = null; } }
function setListen(card, on) { const b = $('[data-a="listen"]', card); if (b) b.innerHTML = I(on ? "stop" : "listen") + `<span>${t(on ? "stop" : "listen")}</span>`; }
function listen(card) {
  if (speaking === card) return stopVoice();
  stopVoice(); const me = ++run, id = card.dataset.id, spans = $$(".s", card), panels = $$(".panel", card), box = $(".panels", card);
  stopVideo(card, true); speaking = card; setListen(card, true); countOnce("listeners", "day");
  let at = -1;
  const show = n => { if (n === at) return; if (spans[at]) spans[at].classList.remove("now"); at = n; const s = spans[n]; if (!s) return; s.classList.add("now");
    const p = panels.indexOf(s.closest(".panel")); if (box.scrollWidth > box.clientWidth + 4) { if (Math.round(box.scrollLeft / box.clientWidth) !== p) box.scrollTo({ left: p * box.clientWidth, behavior: "smooth" }); } else s.scrollIntoView({ block: "nearest" }); };
  const finish = () => { if (me !== run) return; const nx = card.nextElementSibling; stopVoice(); if (card.closest("#feed") && nx) { nx.scrollIntoView({ behavior: "smooth" }); if (nx.dataset.k === "idea" && !$("video", nx)) { const w = run; setTimeout(() => { if (w === run) listen(nx); }, 900); } } };
  const phoneVoice = () => { if (!synth) { stopVoice(); return toast(t("novoice")); } let n = 0;
    (function step() { if (me !== run) return; if (n >= spans.length) return finish(); show(n); const s = spans[n++];
      const u = new SpeechSynthesisUtterance(s.textContent.replace(/₹\s?([\d,]+)/g, "$1 rupees").replace(/___/g, "blank")), v = voice(); if (v) u.voice = v; u.lang = v ? v.lang : "en-IN"; u.rate = S.lang === "hi" ? .92 : .98;
      u.onend = step; u.onerror = x => { if (me === run) { stopVoice(); if (!/cancel|interrupt/.test(x.error)) toast(t("novoice")); } }; synth.speak(u); })(); };
  const times = !window.PREVIEW && AUDIO[S.lang] && AUDIO[S.lang][id];
  if (!times || times.length !== spans.length) return phoneVoice();
  let fell = false; const fallback = () => { if (me === run && !fell) { fell = true; player.onended = player.ontimeupdate = player.onerror = null; phoneVoice(); } };
  player.src = `audio/${S.lang}/${id}.mp3`; player.onerror = fallback; player.onended = finish;
  player.ontimeupdate = () => { let n = 0; while (n + 1 < times.length && times[n + 1] <= player.currentTime + .05) n++; show(n); };
  show(0); player.play().catch(x => { if (x.name !== "AbortError") fallback(); });
}

/* ---------- share: a story-size picture plus a link ---------- */
const ideaUrl = id => (/^https?:/.test(location.protocol) && !window.PREVIEW ? new URL("idea/" + id + ".html", location.href.split("#")[0]).href : "");
async function storyImage(id) {
  const i = byId[id], el = document.createElement("i"); el.className = "t-" + i.topic; document.body.append(el);
  const cs = getComputedStyle(el), [paper, ink, pop] = ["--paper", "--ink", "--pop"].map(v => cs.getPropertyValue(v).trim()); el.remove();
  const cv = document.createElement("canvas"); cv.width = 1080; cv.height = 1920; const x = cv.getContext("2d");
  x.fillStyle = paper; x.fillRect(0, 0, 1080, 1920);
  const css = `.i,.p{fill:none;stroke:${ink};stroke-width:5}.p{stroke:${pop}}.thin{stroke-width:2.5}.big{stroke-width:9}.dash{stroke-dasharray:6 7}.I{fill:${ink}}.P{fill:${pop}}.paper{fill:${paper}}text{font:600 15px sans-serif;fill:${ink}}.inv{fill:${paper}}.num{font-size:26px;font-weight:700}.num2{font-size:17px}.sm2{font-size:13px}.tilt{transform:rotate(-7deg);transform-origin:170px 70px}`;
  const src = ART(i.art).replace("<svg ", `<svg xmlns="http://www.w3.org/2000/svg" width="1020" height="750" `).replace(">", `><style>${css}</style>`);
  const im = new Image(); await new Promise((ok, no) => { im.onload = ok; im.onerror = no; im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(src); });
  x.drawImage(im, 30, 230, 1020, 750); x.fillStyle = ink; x.textBaseline = "top";
  const wrap = (s, font, y, lh) => { x.font = font; let l = ""; for (const w of s.split(" ")) { if (x.measureText(l + w).width > 920) { x.fillText(l, 80, y); y += lh; l = ""; } l += w + " "; } x.fillText(l, 80, y); return y + lh; };
  await document.fonts.ready;
  let y = wrap(i[S.lang].hook, `800 92px "Anek Latin", sans-serif`, 1040, 96); y = wrap(i.src.author + ", " + i.src.title, `500 42px "Anek Latin", sans-serif`, y + 26, 52);
  x.font = `700 46px "Anek Latin", sans-serif`; x.fillText(CONFIG.name, 80, 1770);
  return new Promise(ok => cv.toBlob(ok, "image/png"));
}
async function share(id) {
  countOnce("shares", "day");
  const text = byId[id][S.lang].hook, url = ideaUrl(id);
  try {
    const f = new File([await storyImage(id)], id + ".png", { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [f] })) return await navigator.share({ files: [f], text: text + (url ? " " + url : "") });
    if (navigator.share) return await navigator.share({ title: CONFIG.name, text, url: url || undefined });
    await navigator.clipboard.writeText(text + (url ? " " + url : "")); toast(t("copied"));
  } catch (e) { if (e.name !== "AbortError") try { await navigator.clipboard.writeText(text + (url ? " " + url : "")); toast(t("copied")); } catch (_) {} }
}
let tt; function toast(m) { const e = $("#toast"); e.textContent = m; e.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => e.classList.remove("show"), 2600); if (sheet.open) sheet.append(e); else document.body.append(e); }

/* ---------- events ---------- */
document.addEventListener("click", e => {
  if (e.target.matches(".card video")) { const c = e.target.closest(".card"); if (e.target.paused) playVideo(c, true); else stopVideo(c, true); return; }
  const b = e.target.closest("[data-a]"); if (!b) return;
  const a = b.dataset.a, card = b.closest(".card"), id = b.dataset.id || (card && card.dataset.id);
  const next = () => { const n = card.nextElementSibling; if (n) n.scrollIntoView({ behavior: "smooth" }); };
  ({
    start() { S.lang = b.dataset.l; S.started = true; countOnce("started", "ever"); countOnce("started-" + S.lang, "ever"); view = "today"; buildSet(); render(); },
    lang() { S.lang = b.dataset.l; persist(); render(); },
    size() { S.size = +b.dataset.n; S.set = null; persist(); render(); },
    topic() { const k = b.dataset.t, on = S.topics.includes(k); if (on && S.topics.length === 1) return toast(t("keepOne")); S.topics = on ? S.topics.filter(x => x !== k) : [...S.topics, k]; S.set = null; persist(); b.setAttribute("aria-pressed", !on); },
    f() { filter.t = b.dataset.t; $$('[data-a="f"]').forEach(x => x.setAttribute("aria-pressed", x === b)); list(); },
    open() { openIdea(id); }, reread() { openIdea(id); }, close() { sheet.close(); }, next,
    vplay() { stopVoice(); playVideo(card, true); }, again() { playVideo(card, true); },
    sound() { const v = $("video", card); v.muted = !v.muted; S.sound = !v.muted; persist(); soundLabel(card, S.sound); if (v.paused) playVideo(card, true); },
    listen() { listen(card); }, share() { share(id); },
    snext() { stepStory(1); }, sprev() { stepStory(-1); },
    guess() { const bt = ST.s[S.lang].beats[ST.n], k = +b.dataset.n; $$(".sask button").forEach((x, j) => { x.disabled = true; x.classList.toggle("yes", j === bt.right); x.classList.toggle("mine", j === k); }); $(".sask").insertAdjacentHTML("afterend", `<p class="sreply" role="status">${esc(bt.r[k])}</p>`); const f = $(".sfwd"); f.hidden = false; f.focus({ preventScroll: true }); },
    async sshare() { const s = STORIES.find(x => x.id === id), text = s[S.lang].title + ". " + s[S.lang].point, url = location.href.split("#")[0] + "#/s/" + id; countOnce("shares", "day"); try { if (navigator.share) await navigator.share({ title: CONFIG.name, text, url }); else { await navigator.clipboard.writeText(text + " " + url); toast(t("copied")); } } catch (e) {} },
    save() { const on = S.saved.includes(id); S.saved = on ? S.saved.filter(x => x !== id) : [...S.saved, id]; persist(); $$(`.card[data-id="${id}"] [data-a="save"]`).forEach(x => { x.setAttribute("aria-pressed", !on); $("span", x).textContent = on ? t("save") : t("saved"); }); if (view === "library") list(); },
    pick() { const it = S.set.items[[...card.parentNode.children].indexOf(card)], n = +b.dataset.n; if (it.pick != null) return; it.pick = n; const i = byId[id], ok = n === i[S.lang].a; grade(id, ok);
      $$(".opts button", card).forEach(x => { x.disabled = true; if (+x.dataset.n === i[S.lang].a) x.classList.add("good"); else if (x === b) x.classList.add("bad"); }); $(".why", card).innerHTML = why(i, n); $('[data-a="next"]', card).focus({ preventScroll: true }); },
    more() { buildSet(); render(); },
    reset() { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = t("resetQ"); } else { const { lang, first, hits } = S; S = Object.assign(fresh(), { lang, first, hits }); persist(); view = "today"; location.hash = "#/today"; render(); } },
  })[a]?.();
});
document.addEventListener("keydown", e => {
  if (view === "stories" && $(".story[data-tap]")) { if (e.key === "ArrowRight" && !$(".sfwd").hidden) { e.preventDefault(); return stepStory(1); } if (e.key === "ArrowLeft") { e.preventDefault(); return stepStory(-1); } }
  if (e.target.matches("input") || !["today", "reels"].includes(view) || sheet.open || !S.started) return; const f = $("#feed"); if (!f) return;
  const c = f.children[Math.round(f.scrollTop / f.clientHeight)], p = $(".panels", c);
  if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); const n = e.key === "ArrowDown" ? c.nextElementSibling : c.previousElementSibling; if (n) n.scrollIntoView({ behavior: "smooth" }); }
  if (p && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { e.preventDefault(); p.scrollBy({ left: (e.key === "ArrowRight" ? 1 : -1) * p.clientWidth, behavior: "smooth" }); }
});
function route() {
  const [, a, b] = location.hash.split("/");
  if (a === "i") { if (!$("#app").children.length) render(); return openIdea(b); }
  if (a === "s" && STORIES.some(x => x.id === b)) { view = "stories"; if (sheet.open) sheet.close(); render(); return openStory(b); }
  if (a === "w" && STORIES.some(x => x.id === b && x.video)) { view = "stories"; if (sheet.open) sheet.close(); render(); return watchStory(b); }
  view = ["today", "reels", "stories", "library", "you"].includes(a) ? a : "today"; if (sheet.open) sheet.close(); render();
}
window.addEventListener("hashchange", route); route(); countVisit();
if ("serviceWorker" in navigator && !window.PREVIEW && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
