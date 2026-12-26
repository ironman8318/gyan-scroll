const CONFIG = {
  name: "Gyan Scroll",
  amazonTag: "",            // your Amazon Associates India tag, e.g. "gyanscroll-21". Empty = plain links.
  recallDays: [1, 5, 21, 60],
  // Anonymous totals only, e.g. "sets finished: 41". No names, ids or cookies are sent. Set to "" to switch off.
  counter: "https://abacus.jasoncameron.dev/hit/gyan-scroll-8318/",
};
const TOPICS = {
  mind: { en: "Mind", hi: "Dimaag" }, money: { en: "Money", hi: "Paisa" }, work: { en: "Work", hi: "Kaam" },
  people: { en: "People", hi: "Log" }, life: { en: "Life", hi: "Zindagi" }, world: { en: "World", hi: "Duniya" },
};
const UI = {
  en: { play: "Play video", soundOn: "Sound on", soundOff: "Tap for sound", why: "Why it works", again: "Watch again", stories: "Stories", read: "Read", watch: "Watch", tapOn: "Tap to go on", guess: "What do you think?", point: "The point", behind: "What's behind it", tonight: "Try it", srcs: "Sources", nextStory: "Next story", done: "Read", allStories: "All stories", storiesB: "Old fables, told one tap at a time, with what psychology says about them.", back: "Go back", reels: "Reels", reelsT: "That's every reel so far", reelsB: "Today's set has more ideas to read, listen to and test yourself on.", reelsGo: "Open today's set", videosT: "Short videos", videosB: "", inEn: "", see: "See the idea", goOn: "Go on", readStory: "Read the story", toSet: "Back to today's set", yest: "Yesterday's ideas", welcomeBack: "Welcome back", helloB: n => n === 1 ? "One quick question about this, then something new." : `${n} quick questions about these, then something new.`, begin: "Start", skipped: "You skipped these", tomorrow: "Tomorrow, after your questions", review: "Review now", revT: (a, b) => `${a} of ${b} right`, revB: "The ones you missed come back tomorrow. The rest wait longer each time.", nothing: "Nothing read yet. Open an idea in today's set and it shows up here.", half: "Coloured: read. Dark: you can recall it.", keep: "Keep it", wipe: "Yes, delete everything", other: "Hinglish mein padho", today: "Today", library: "Library", you: "You", listen: "Listen", stop: "Stop", save: "Save", saved: "Saved", share: "Share",
    idea: "The idea", eg: "In real life", try: "Try it", from: "From", find: "Find this book", findRead: "Read more: ", swipe: "Swipe left for the idea", swipeUp: "Swipe up for the next one",
    ev: { s: "Well supported by research", m: "Evidence is mixed", c: "Classic thought, not a tested claim", h: "Historical record" },
    recall: "Do you remember?", right: "Yes.", wrong: "Not quite.", reread: "Reread the idea", next: "Next",
    doneT: "That's today's set", doneB: "You can close this now. What you read comes back as a quick question tomorrow, so it stays with you.", more: "Do one more set", learned: "What you read",
    search: "Search ideas", all: "All", savedOnly: "Saved", videos: "Videos", none: "Nothing matches. Try another word or topic.", noneSaved: "Nothing saved yet. Tap Save on any idea to keep it here.",
    met: n => n === 1 ? "idea read" : "ideas read", hold: n => `${n} you can recall`, due: n => `${n} to review now`, week: "Last 7 days", settings: "Settings", lang: "Language", size: "Ideas in a set", topics: "Topics", reset: "Delete my progress", resetQ: "Delete all progress and saved ideas on this device?", local: "Progress is stored only on this device. The site counts totals, such as visits, but never who you are.",
    w1: "Scroll something worth remembering", w2: "Short ideas from classic books and real research. A set takes a few minutes, then it ends.", promise: "No sign-up, no questions, no payment.", allIdeas: "All ideas", close: "Close", copied: "Link copied", novoice: "This browser has no voice for reading aloud.", keepOne: "Keep at least one topic.", q: "Question", of: "of" },
  hi: { play: "Video chalao", soundOn: "Sound on", soundOff: "Sound ke liye tap karo", why: "Kyun kaam karta hai", again: "Phir se dekho", stories: "Kahani", read: "Padho", watch: "Dekho", tapOn: "Aage ke liye tap karo", guess: "Tumhe kya lagta hai?", point: "Matlab kya hai", behind: "Iske peeche kya hai", tonight: "Karke dekho", srcs: "Kahan se", nextStory: "Agli kahani", done: "Padh li", allStories: "Saari kahaniyan", storiesB: "Purani kahaniyan, ek ek tap mein, aur psychology unke baare mein kya kehti hai.", back: "Peeche", reels: "Reels", reelsT: "Abhi itne hi reels hain", reelsB: "Aaj ke set mein padhne, sunne aur khud ko test karne ke liye aur ideas hain.", reelsGo: "Aaj ka set kholo", videosT: "Chhote videos", videosB: "Videos abhi English mein hain.", inEn: " (English)", see: "Idea dekho", goOn: "Aage", readStory: "Kahani padho", toSet: "Aaj ke set par wapas", yest: "Kal ke ideas", welcomeBack: "Welcome back", helloB: n => `Pehle ${n} chhota sawaal, phir kuch naya.`.replace("chhota", n === 1 ? "chhota" : "chhote"), begin: "Shuru karo", skipped: "Yeh chhod diye", tomorrow: "Kal, sawaalon ke baad", review: "Abhi dohrao", revT: (a, b) => `${b} mein se ${a} sahi`, revB: "Jo galat hue woh kal phir aayenge. Baaki har baar thode aur din baad.", nothing: "Abhi kuch nahi padha. Aaj ke set mein koi idea kholo, yahan dikhega.", half: "Rangeen: padha. Gehra: yaad hai.", keep: "Rehne do", wipe: "Haan, sab delete karo", other: "Read in English", today: "Aaj", library: "Library", you: "Tum", listen: "Suno", stop: "Roko", save: "Save", saved: "Saved", share: "Share",
    idea: "Baat kya hai", eg: "Asli zindagi mein", try: "Karke dekho", from: "Kahan se", find: "Yeh kitaab dhoondho", findRead: "Aur padho: ", swipe: "Idea ke liye left swipe karo", swipeUp: "Agle ke liye upar swipe karo",
    ev: { s: "Research ka achha support hai", m: "Research pakki nahi hai", c: "Purani soch hai, research se test nahi hui", h: "Sach mein hua tha" },
    recall: "Yaad hai?", right: "Bilkul.", wrong: "Nahi, yeh nahi.", reread: "Idea dobara padho", next: "Aage",
    doneT: "Aaj ka set poora", doneB: "Ab ise band kar sakte ho. Jo padha, kal uska ek chhota sawaal aayega, taaki yaad rahe.", more: "Ek set aur karo", learned: "Aaj kya padha",
    search: "Ideas dhoondho", all: "Sab", savedOnly: "Saved", videos: "Videos", none: "Kuch nahi mila. Doosra shabd ya topic try karo.", noneSaved: "Abhi kuch save nahi kiya. Kisi bhi idea par Save dabao.",
    met: n => n === 1 ? "idea padha" : "ideas padhe", hold: n => `${n} yaad ${n === 1 ? "hai" : "hain"}`, due: n => `${n} abhi dohraane ${n === 1 ? "hai" : "hain"}`, week: "Pichhle 7 din", settings: "Settings", lang: "Bhaasha", size: "Ek set mein ideas", topics: "Topics", reset: "Meri progress delete karo", resetQ: "Is device se saari progress aur saved ideas delete karein?", local: "Progress sirf isi device par rehti hai. Site sirf total ginti hai, jaise visits, yeh kabhi nahi ki tum kaun ho.",
    w1: "Kuch aisa scroll karo jo yaad rahe", w2: "Classic kitaabon aur asli research ke chhote ideas. Ek set kuch minute ka hai, phir khatam.", promise: "No sign-up, no questions, no payment.", allIdeas: "Saare ideas", close: "Band karo", copied: "Link copy ho gaya", novoice: "Is browser mein padhkar sunane wali awaaz nahi hai.", keepOne: "Kam se kam ek topic rakho.", q: "Sawaal", of: "/" },
};

/* ---------- state ---------- */
const KEY = "gyan-scroll-1", DAY = 864e5;
const fresh = () => ({ lang: "en", topics: Object.keys(TOPICS), size: 5, loud: false, watched: {}, shown: {}, read: {}, started: false, guest: false, next: "", first: "", fin: "", hits: {}, seen: {}, saved: [], days: {}, set: null });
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

/* A set: a story, new ideas spread over the chosen topics, and recall questions. It always ends.
   When old questions pile up it asks more of them and adds fewer new ideas. */
function buildSet(first) {
  const due = dueIds(), newDay = !S.set || S.set.v !== 3 || S.set.date !== today(), far = due.length > 12, some = due.length > 6;
  let room = far ? Math.max(2, Math.round(S.size * .4)) : some ? Math.max(2, Math.round(S.size * .6)) : S.size;
  const old = due.slice(0, far ? 7 : some ? 5 : 3).filter(id => id !== first);
  const story = newDay && STORIES.find(s => !S.read[s.id] && !S.shown["s:" + s.id]); if (story && room > 2) room--;
  const open = i => S.topics.includes(i.topic) && i.id !== first, ideas = first ? [first] : [];
  const vids = shuffle(IDEAS.filter(i => open(i) && hasVideo(i.id) && !S.watched[i.id] && !S.shown[i.id])).slice(0, Math.min(3, Math.ceil(room / 2))).map(i => i.id);
  if (newDay && S.next && byId[S.next] && !S.seen[S.next] && S.next !== first) ideas.push(S.next);
  const pools = shuffle(S.topics).map(tp => shuffle(IDEAS.filter(i => open(i) && i.topic === tp && !S.seen[i.id] && !ideas.includes(i.id) && !(vids.length && hasVideo(i.id)))).sort((a, b) => (S.shown[b.id] || 0) - (S.shown[a.id] || 0))); // skipped ones wait at the back
  const fresh = []; while (fresh.length < room + 1 && pools.some(p => p.length)) for (const p of pools) if (p.length) fresh.push(p.pop().id);
  S.next = "";
  while (ideas.length < room && (vids.length || fresh.length)) { if (vids.length) ideas.push(vids.shift()); if (fresh.length && ideas.length < room) ideas.push(fresh.shift()); }
  if (ideas.length < room) // library finished: bring back the ones read longest ago
    ideas.push(...IDEAS.filter(i => open(i) && !ideas.includes(i.id)).sort((a, b) => (S.seen[a.id]?.ts || 0) - (S.seen[b.id]?.ts || 0)).slice(0, room - ideas.length).map(i => i.id));
  S.next = fresh.shift() || "";
  const ask = old.filter(id => !ideas.includes(id)), q = id => ({ k: "quiz", id }), items = [];
  if (newDay && ask.length && !first) { const ids = ask.splice(0, 3); items.push({ k: "hello", ids }, ...ids.map(q)); }
  ideas.forEach((id, n) => {
    if (story && n === (first ? 1 : S.lang === "hi" ? 0 : 2)) items.push({ k: "story", id: story.id });
    items.push({ k: "idea", id });
    if (ask.length) items.push(q(ask.shift()));
    if (!some && n >= 2 && (n % 2 === 0 || n === ideas.length - 1)) items.push(q(ideas[n - 2])); // dropped later if that idea is never opened
  });
  if (story && !items.some(x => x.k === "story")) items.push({ k: "story", id: story.id });
  items.push(...ask.map(q));
  S.set = { v: 3, date: today(), items, pos: 0 };
  persist();
}
function markSeen(id) { // read = opened, listened to or watched, not just scrolled past
  if (!byId[id]) return;
  if (!S.seen[id]) { S.seen[id] = { box: 0, due: midnight(1), ok: 0, n: 0 }; S.days[today()] = (S.days[today()] || 0) + 1; }
  S.seen[id].ts = Date.now(); persist();
}
function grade(id, ok) {
  const r = S.seen[id] || (S.seen[id] = { box: 0, ok: 0, n: 0 }), top = CONFIG.recallDays.length - 1;
  const wasDue = !r.due || r.due <= Date.now();
  r.n++; if (ok) r.ok++;
  if (!ok) { r.box = 0; r.due = midnight(1); r.miss = 1; }
  else { r.miss = 0; r.box = Math.min(r.box + (wasDue ? 1 : 0), top); r.due = midnight(CONFIG.recallDays[r.box]); }
  persist();
}
const canRecall = id => S.seen[id] && S.seen[id].ok > 0 && !S.seen[id].miss;

/* ---------- anonymous totals ---------- */
let mine = false; try { mine = !!localStorage.getItem("gyan-scroll-owner"); } catch (e) {} // set on the totals page, so your own visits stay out
const counting = CONFIG.counter && !mine && !window.PREVIEW && location.protocol === "https:" && !navigator.globalPrivacyControl && navigator.doNotTrack !== "1";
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
  if (S.fin && Math.round((new Date(d + "T12:00") - new Date(S.fin + "T12:00")) / DAY) === 1) countOnce("finback-" + S.fin, "ever"); // of the people who first finished a set that day, who came back the next
}

/* ---------- cards ---------- */
const icon = { listen: "M4 9v6h4l5 4V5L8 9H4zM16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12", stop: "M6 6h12v12H6z", save: "M6 4h12v16l-6-4-6 4z", play: "M7 4l13 8-13 8z", sound: "M4 9v6h4l5 4V5L8 9H4zM16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12", mute: "M4 9v6h4l5 4V5L8 9H4zM16.5 9.5l5 5M21.5 9.5l-5 5", share: "M12 15V4M8 8l4-4 4 4M5 13v7h14v-7", close: "M6 6l12 12M18 6L6 18" };
const I = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${icon[n]}"/></svg>`;
const sentences = s => (s.match(/(?:[^.!?]|\.(?=\d))+[.!?]+["”]?\s*|[^.!?]+$/g) || [s]).reduce((a, x) => { // keep "₹4.5" and tiny fragments together
  if (a.length && a[a.length - 1].trim().length < 12) a[a.length - 1] += x; else a.push(x); return a; }, []);
const say = s => sentences(s).map(x => `<span class="s">${esc(x)}</span>`).join("");
const amazon = q => "https://www.amazon.in/s?k=" + encodeURIComponent(q) + (CONFIG.amazonTag ? "&tag=" + CONFIG.amazonTag : "");

const hasVideo = id => !window.PREVIEW && !!(VIDEO[S.lang] || {})[id]; // today's set and the library only use videos in the reader's language
const anyVideo = id => window.PREVIEW ? "" : hasVideo(id) ? S.lang : VIDEO.en[id] ? "en" : ""; // the video shelf shows every one
function ideaCard(id, o = {}) {
  const i = byId[id], c = i[S.lang], sv = S.saved.includes(id), s = i.src, v = o.reel ? anyVideo(id) : hasVideo(id) ? S.lang : "", end = v && ENDINGS[id][S.lang], nx = o.next || t("next");
  return `<article class="card idea t-${i.topic}${v ? " vid" : ""}" data-k="idea" data-id="${id}">
    <div class="panels" tabindex="0" aria-label="${esc(c.hook)}">
      ${v ? `<section class="panel first"><video playsinline preload="none" poster="video/${v}/${id}.jpg" data-src="video/${v}/${id}.mp4" aria-label="${esc(c.hook)}"></video><button class="play" data-a="vplay" aria-label="${t("play")}" hidden>${I("play")}</button><button class="snd" data-a="sound" aria-pressed="${S.loud}">${I(S.loud ? "sound" : "mute")}<span>${t(S.loud ? "soundOn" : "soundOff")}</span></button><h2 class="sr">${say(c.hook)}</h2><div class="fin" hidden><h2>${esc(end[0])}</h2><p>${esc(end[1])}</p><h3>${t("try")}</h3><p class="lead">${esc(c.try)}</p><div class="row"><button data-a="next">${nx}</button><button class="quiet" data-a="again">${t("again")}</button></div></div></section>` : `<section class="panel first"><div class="fig">${ART(i.art)}</div><h2>${say(c.hook)}</h2><button class="see" data-a="fwd">${t("see")}</button></section>`}
      <section class="panel"><h3>${t("idea")}</h3><p class="lead">${say(c.idea)}</p><h3>${t("eg")}</h3><p>${say(c.eg)}</p></section>
      <section class="panel"><h3>${t("try")}</h3><p class="lead">${say(c.try)}</p>
        <div class="src"><h3>${t("from")}</h3><p><b>${esc(s.title)}</b><br>${esc(s.author)}, ${esc(s.year)}</p><p class="ev ev-${i.ev}">${t("ev")[i.ev]}</p>
        <a class="link" target="_blank" rel="noopener${CONFIG.amazonTag ? " sponsored" : ""}" href="${amazon(s.book || s.read)}">${s.book ? t("find") : t("findRead") + esc(s.read)}</a></div></section>
    </div>
    <footer><div class="pips"><i class="on"></i><i></i><i></i><button class="hint" data-a="fwd">${v ? t("see") : ""}</button></div>
      <div class="acts"><button data-a="listen">${I("listen")}<span>${t("listen")}</span></button><button data-a="save" aria-pressed="${sv}">${I("save")}<span>${sv ? t("saved") : t("save")}</span></button><button data-a="share">${I("share")}<span>${t("share")}</span></button><button class="nx" data-a="next">${nx}</button></div></footer>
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
const recap = (ids, tap = true) => `<ul class="recap">${ids.map(id => `<li>${tap ? `<button data-a="open" data-id="${id}" class="t-${byId[id].topic}">${esc(byId[id][S.lang].hook)}</button>` : `<p class="t-${byId[id].topic}">${esc(byId[id][S.lang].hook)}</p>`}</li>`).join("")}</ul>`;
function endBody() {
  if (view === "review") { const it = rev.items; return `<div class="qbody"><h2>${t("revT")(it.filter(x => x.pick === byId[x.id][S.lang].a).length, it.length)}</h2><p class="lead">${t("revB")}</p><a class="main" href="#/today">${t("toSet")}</a></div>`; }
  const ids = S.set.items.filter(x => x.k === "idea").map(x => x.id), got = ids.filter(id => S.seen[id]), not = ids.filter(id => !S.seen[id]), nx = byId[S.next];
  return `<div class="qbody"><h2>${t("doneT")}</h2><p class="lead">${t("doneB")}</p>${nx ? `<h3>${t("tomorrow")}</h3><p class="soon t-${nx.topic}">${esc(nx[S.lang].hook)}</p>` : ""}${got.length ? `<h3>${t("learned")}</h3>${recap(got)}` : ""}${not.length ? `<h3>${t("skipped")}</h3>${recap(not)}` : ""}<button class="main" data-a="more">${t("more")}</button></div>`;
}
const endCard = () => `<article class="card end" data-k="end">${endBody()}</article>`;
const helloCard = x => { const y = x.ids.every(id => (S.seen[id]?.ts || 0) >= midnight(-1)); return `<article class="card end hello" data-k="hello"><div class="qbody"><h2>${t(y ? "yest" : "welcomeBack")}</h2><p class="lead">${t("helloB")(x.ids.length)}</p>${recap(x.ids, false)}<button class="main" data-a="next">${t("begin")}</button></div></article>`; };
const storyCard = id => { const s = STORIES.find(x => x.id === id), c = s[S.lang]; return `<article class="card scard p-${s.pal}" data-k="story" data-id="${id}"><img src="${storyPic(s.cover)}" alt=""><div class="sc"><h2>${esc(c.title)}</h2><p class="lead">${esc(c.sub)}</p><button class="see" data-a="sopen">${t("readStory")}</button></div></article>`; };

/* ---------- video cards: play when on screen, with sound if the browser allows it ---------- */
const calm = matchMedia("(prefers-reduced-motion: reduce)");
function playVideo(card, asked) {
  const v = $("video", card); if (!v || (sheet.open && !sheet.contains(card))) return; if (!v.dataset.ready) { v.dataset.ready = 1; if (!v.src) v.src = v.dataset.src; v.addEventListener("error", () => showPlay(card, true)); v.addEventListener("timeupdate", () => { if (v.duration && v.currentTime > v.duration * .8 && !v.dataset.done) { v.dataset.done = 1; countOnce("video-finished", "day"); const id = card.dataset.id; if (byId[id]) { S.watched[id] = 1; markSeen(id); } } }); v.addEventListener("ended", () => setTimeout(() => { if (v.ended) showFin(card, true); }, 900)); }
  if ($(".fin", card) && !$(".fin", card).hidden) { if (!asked) return; showFin(card, false); v.currentTime = 0; }
  if (calm.matches && !asked) return showPlay(card, true);
  v.muted = !S.loud; showPlay(card, false); countOnce("video-watchers", "day");
  const p = v.play(); if (p) p.catch(e => { if (e.name === "AbortError") return; if (!v.muted) { v.muted = true; soundLabel(card, false); v.play().catch(() => showPlay(card, true)); } else showPlay(card, true); });
  soundLabel(card, !v.muted);
  const n = card.nextElementSibling && $("video", card.nextElementSibling); if (n && !n.src) { n.preload = "auto"; n.src = n.dataset.src; n.dataset.warm = 1; }
}
function stopVideo(card, keep) { const v = $("video", card); if (!v) return; const fin = $(".fin", card), over = fin && !fin.hidden; v.pause(); if (!keep) { if (v.readyState) v.currentTime = 0; showFin(card, false); } else if (!over) showPlay(card, true); }
const showFin = (card, yes) => { const f = $(".fin", card); if (!f) return; f.hidden = !yes; card.classList.toggle("over", yes); const s = $(".snd", card); if (s) s.hidden = yes; if (yes) showPlay(card, false); };
const showPlay = (card, yes) => { const b = $(".play", card); if (b) b.hidden = !yes; };
const soundLabel = (card, yes) => { const b = $(".snd", card); if (b) { b.setAttribute("aria-pressed", yes); b.innerHTML = I(yes ? "sound" : "mute") + `<span>${t(yes ? "soundOn" : "soundOff")}</span>`; } };

/* ---------- views ---------- */
let view = "today", io, dwell;
const app = $("#app"), sheet = $("#sheet");
function nav() {
  $("#nav").innerHTML = `<a class="brand" href="#/today">${CONFIG.name}</a>` + ["today", "stories", "library", "you"].map(v => `<a href="#/${v}" ${v === ({ reels: "stories", review: "you" }[view] || view) ? 'aria-current="page"' : ""}>${t(v)}${v === "you" && dueIds().length ? `<b class="dot" aria-label="${t("due")(dueIds().length)}"></b>` : ""}</a>`).join("");
  document.documentElement.lang = S.lang === "hi" ? "hi-Latn" : "en";
}
function render() {
  stopVoice(); $$("video").forEach(v => v.pause()); if (io) io.disconnect(); clearTimeout(dwell); ST = null;
  document.body.dataset.view = S.started ? view : "welcome";
  nav();
  if (!S.started) return welcome();
  ({ today: feed, review: feed, reels, stories, library, you })[view]();
}
const topicPicker = () => `<div class="chips">${Object.entries(TOPICS).map(([k, v]) => `<button class="t-${k}" data-a="topic" data-t="${k}" aria-pressed="${S.topics.includes(k)}">${v[S.lang]}</button>`).join("")}</div>`;
const langPicker = () => `<div class="seg">${[["en", "English"], ["hi", "Hinglish"]].map(([k, v]) => `<button data-a="lang" data-l="${k}" aria-pressed="${S.lang === k}">${v}</button>`).join("")}</div>`;
function welcome() { // one tap to the first idea: language is the only choice, everything else lives in You
  app.innerHTML = `<div class="welcome"><div class="card on t-mind sample" aria-hidden="true">${ART(byId["forgetting-curve"].art)}</div><div class="say"><h1>${t("w1")}</h1><p class="lead">${t("w2")}</p><div class="go"><button class="main" data-a="start" data-l="en">Start in English</button><button class="main alt" data-a="start" data-l="hi">Hinglish mein shuru karo</button></div><p class="note">${t("promise")}</p></div></div>`;
}
let rev = null; // a run of old questions, started from You; kept apart from today's set
const now = () => view === "review" ? rev : S.set;
function feed() {
  if (view === "review") { if (!rev) rev = { items: dueIds().slice(0, 10).map(id => ({ k: "quiz", id })), pos: 0 }; if (!rev.items.length) { rev = null; location.hash = "#/you"; return; } }
  else if (!S.set || S.set.date !== today() || S.set.v !== 3) buildSet();
  const st = now(), it = st.items, make = { idea: x => ideaCard(x.id), quiz: quizCard, story: x => storyCard(x.id), hello: helloCard };
  app.innerHTML = `<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${it.length}">${it.map(x => `<i class="${x.k}"></i>`).join("")}</div><div class="feed" id="feed">${it.map(x => make[x.k](x)).join("")}${endCard()}</div>`;
  const f = $("#feed"), bar = $(".bar");
  f.scrollTop = Math.min(st.pos, it.length) * f.clientHeight;
  io = new IntersectionObserver(es => es.forEach(e => {
    const c = e.target, k = c.dataset.k; c.classList.toggle("on", e.isIntersecting); e.isIntersecting ? playVideo(c) : stopVideo(c);
    if (!e.isIntersecting) return;
    for (let n = c.nextElementSibling; n && n.dataset.k === "quiz";) { // never ask about an idea that was not opened
      const after = n.nextElementSibling, at = [...f.children].indexOf(n); if (!S.seen[n.dataset.id]) { it.splice(at, 1); bar.children[at].remove(); io.unobserve(n); n.remove(); } n = after; }
    const n = [...f.children].indexOf(c); st.pos = n; bar.setAttribute("aria-valuenow", n); [...bar.children].forEach((b, j) => b.classList.toggle("done", j <= n));
    if (k === "story") S.shown["s:" + c.dataset.id] = 1;
    if (k === "end") { c.innerHTML = endBody(); if (view === "today" && !st.done) { st.done = true; count("sets-finished"); countOnce("people-finished", "ever"); if (!S.fin) { S.fin = today(); countOnce("fin-" + S.fin, "ever"); } } }
    persist(); bar.dataset.tone = k === "quiz" ? "dark" : "light"; look(c); if (k !== "idea") nav();
  }), { root: f, threshold: .6 });
  [...f.children].forEach(c => { io.observe(c); wirePanels(c); });
}
function look(card) { // on a laptop the whole idea is visible at once, so staying on it counts as reading
  if (sheet.open && !sheet.contains(card)) return; clearTimeout(dwell); const id = card.dataset.id, p = $(".panels", card); if (!p || !byId[id]) return; S.shown[id] = 1;
  if (p.scrollWidth <= p.clientWidth + 4) dwell = setTimeout(() => markSeen(id), 4000);
}
let reelFrom = "";
function reels() { // every video in one feed: the one tapped first, then the ones not watched yet
  const rank = id => id === reelFrom ? -1 : S.watched[id] || 0, ids = IDEAS.filter(i => anyVideo(i.id)).map(i => i.id).sort((a, b) => rank(a) - rank(b));
  app.innerHTML = `<div class="feed" id="feed">${ids.map(id => ideaCard(id, { reel: 1 })).join("")}<article class="card end" data-k="end"><div class="qbody"><h2>${t("reelsT")}</h2><p class="lead">${t("reelsB")}</p><a class="main" href="#/today">${t("reelsGo")}</a></div></article></div>`;
  const f = $("#feed");
  io = new IntersectionObserver(es => es.forEach(e => { const c = e.target; c.classList.toggle("on", e.isIntersecting); if (!e.isIntersecting) return stopVideo(c); playVideo(c); look(c); }), { root: f, threshold: .6 });
  [...f.children].forEach(c => { io.observe(c); wirePanels(c); });
}
/* ---------- stories: one line per tap ---------- */
const storyPic = p => (window.PREVIEW && window.PICS ? PICS[p] : `img/stories/${p}.webp`);
const storyVideo = s => s.video && !window.PREVIEW;
function stories() {
  const vids = IDEAS.filter(i => anyVideo(i.id)), shelf = vids.length ? `<h2 class="sh2">${t("videosT")}</h2>${t("videosB") ? `<p>${t("videosB")}</p>` : ""}<ul class="posters">${vids.map(i => `<li><a href="#/reels/${i.id}"><img loading="lazy" src="video/${anyVideo(i.id)}/${i.id}.jpg" alt="${esc(i[S.lang].hook)}" width="720" height="1280">${I("play")}</a></li>`).join("")}</ul>` : "";
  const covers = `<ul class="covers">${STORIES.map(s => { const c = s[S.lang]; return `<li class="p-${s.pal}"><a class="cv" href="#/s/${s.id}"><img src="${storyPic(s.cover)}" alt="" width="756" height="784"><strong>${esc(c.title)}</strong><span>${esc(c.sub)}</span></a><div class="row"><a class="go1" href="#/s/${s.id}">${S.read[s.id] ? t("done") + " ✓" : t("read")}</a>${storyVideo(s) ? `<a class="go1 alt" href="#/w/${s.id}">${t("watch")}${t("inEn")}</a>` : ""}</div></li>`; }).join("")}</ul>`;
  app.innerHTML = `<div class="page"><h1 class="ttl">${t("stories")}</h1><p class="lead">${t("storiesB")}</p>${S.lang === "hi" ? covers + shelf : shelf + `<h2 class="sh2">${t("allStories")}</h2>` + covers}</div>`;
}
let fromSet = false; // a story opened from today's set goes back to it
const langSwitch = () => S.guest ? `<button class="lg" data-a="other">${t("other")}</button>` : "";
let ST = null; // the open story: { s, n, picked }
function openStory(id) { const s = STORIES.find(x => x.id === id); ST = { s, n: 0 }; countOnce("story-readers", "day"); s[S.lang].beats.forEach(b => { const i = new Image(); i.src = storyPic(b.p); }); drawStory(); }
function drawStory() {
  const { s, n } = ST, c = s[S.lang], end = n >= c.beats.length, b = c.beats[n], pal = (b && b.pal) || (end ? c.beats[n - 1].pal : 0) || s.pal, ix = STORIES.indexOf(s), nx = STORIES[(ix + 1) % STORIES.length];
  const top = `<div class="sbar">${[...c.beats, 0].map((_, k) => `<i class="${k <= n ? "done" : ""}"></i>`).join("")}</div><a class="x" href="${fromSet ? "#/today" : "#/stories"}" aria-label="${t("close")}">${I("close")}</a>${langSwitch()}`;
  if (end) { S.read[s.id] = 1; persist(); countOnce("story-finished", "day"); }
  app.innerHTML = end ? `<article class="story p-${pal} fin2">${top}<div class="sbody"><h3>${t("point")}</h3><h2>${esc(c.point)}</h2><h3>${t("behind")}</h3><p>${esc(c.why)}</p><h3>${t("tonight")}</h3><p class="lead">${esc(c.try)}</p><div class="row">${fromSet ? `<button class="go1" data-a="toset">${t("toSet")}</button>` : `<a class="go1" href="#/s/${nx.id}">${t("nextStory")}</a>${storyVideo(s) ? `<a class="go1 alt" href="#/w/${s.id}">${t("watch")}${t("inEn")}</a>` : ""}`}<button class="go1 alt" data-a="sshare" data-id="${s.id}">${t("share")}</button></div><h3>${t("srcs")}</h3><p class="fine">${esc(s.src)}</p></div></article>`
    : `<article class="story p-${pal}" data-tap>${top}<div class="spic"><img src="${storyPic(b.p)}" alt=""></div><div class="stext" aria-live="polite"><p>${(n ? "" : "") + b.t.split(" ").map((w, k) => `<span style="--k:${k}">${esc(w)}</span>`).join(" ")}</p>${b.ask ? `<div class="sask">${b.ask.map((o, k) => `<button data-a="guess" data-n="${k}">${esc(o)}</button>`).join("")}</div>` : `<p class="stap">${n === 0 ? t("tapOn") : ""}</p>`}</div>${n ? `<button class="sback" data-a="sprev" aria-label="${t("back")}"></button>` : ""}<button class="sfwd" data-a="snext" aria-label="${t("next")}" ${b.ask ? "hidden" : ""}></button></article>`;
  const f = $(".sfwd"); if (f && !f.hidden) f.focus({ preventScroll: true });
}
function stepStory(d) { if (!ST) return; const m = ST.s[S.lang].beats.length; ST.n = Math.max(0, Math.min(m, ST.n + d)); drawStory(); }
function watchStory(id) {
  const s = STORIES.find(x => x.id === id), c = s[S.lang], nx = STORIES[(STORIES.indexOf(s) + 1) % STORIES.length];
  app.innerHTML = `<article class="story watch p-${s.pal} card vid" data-id="${id}"><video playsinline preload="auto" poster="video/en/${id}.jpg" data-src="video/en/${id}.mp4" aria-label="${esc(c.title)}"></video><button class="play" data-a="vplay" aria-label="${t("play")}" hidden>${I("play")}</button><button class="snd" data-a="sound" aria-pressed="${S.loud}">${I(S.loud ? "sound" : "mute")}<span>${t(S.loud ? "soundOn" : "soundOff")}</span></button><a class="x" href="#/stories" aria-label="${t("close")}">${I("close")}</a><div class="fin" hidden><h3>${t("point")}</h3><h2>${esc(c.point)}</h2><h3>${t("tonight")}</h3><p class="lead">${esc(c.try)}</p><div class="row"><a class="go1" href="#/s/${nx.id}">${t("nextStory")}</a><button class="go1 alt" data-a="again">${t("again")}</button></div></div></article>`;
  const card = $(".watch"); $("video", card).addEventListener("ended", () => { S.read[id] = 1; persist(); }); playVideo(card);
}
function wirePanels(card) {
  const p = $(".panels", card); if (!p) return;
  let was = 0; p.addEventListener("scroll", () => { const n = Math.round(p.scrollLeft / p.clientWidth); if (n !== was) { was = n; card.classList.toggle("txt", n > 0); if (n) markSeen(card.dataset.id); if (n) stopVideo(card, true); else if (speaking !== card) playVideo(card); } $$(".pips i", card).forEach((x, k) => x.classList.toggle("on", k === n)); $(".hint", card).textContent = n === 1 ? t("try") : n === 2 ? (card.closest("#feed") ? t("swipeUp") : "") : $("video", card) ? t("see") : ""; }, { passive: true });
}
let filter = { q: "", t: "all" }, listed = [];
function library() {
  app.innerHTML = `<div class="page"><input id="q" type="search" placeholder="${t("search")}" aria-label="${t("search")}" value="${esc(filter.q)}"><div class="chips"><button data-a="f" data-t="all" aria-pressed="${filter.t === "all"}">${t("all")}</button><button data-a="f" data-t="saved" aria-pressed="${filter.t === "saved"}">${t("savedOnly")}</button>${IDEAS.some(i => hasVideo(i.id)) ? `<button data-a="f" data-t="video" aria-pressed="${filter.t === "video"}">${t("videos")}</button>` : ""}${Object.entries(TOPICS).map(([k, v]) => `<button class="t-${k}" data-a="f" data-t="${k}" aria-pressed="${filter.t === k}">${v[S.lang]}</button>`).join("")}</div><div id="list"></div></div>`;
  $("#q").addEventListener("input", e => { filter.q = e.target.value; list(); }); list();
}
function list() {
  const q = filter.q.trim().toLowerCase();
  const st = filter.t === "all" ? STORIES.filter(s => [s.en.title, s.hi.title, s.en.sub, s.hi.sub, s.id.replace(/-/g, " "), "story kahani fable"].join(" ").toLowerCase().includes(q)) : [];
  const r = IDEAS.filter(i => (filter.t === "all" || (filter.t === "saved" ? S.saved.includes(i.id) : filter.t === "video" ? hasVideo(i.id) : i.topic === filter.t)) && (!q || [i.en.hook, i.hi.hook, i.en.idea, i.src.title, i.src.author, i.src.read || "", i.id.replace(/-/g, " ")].join(" ").toLowerCase().includes(q)));
  listed = r.map(i => i.id);
  $("#list").innerHTML = r.length + st.length ? `<ul class="tiles">${st.map(s => `<li><button data-a="openstory" data-id="${s.id}" class="p-${s.pal}"><strong>${esc(s[S.lang].title)}</strong><span><b class="v">${t("stories")}</b> ${esc(s[S.lang].sub)}</span></button></li>`).join("")}${r.map(i => `<li><button data-a="open" data-id="${i.id}" class="t-${i.topic}"><strong>${esc(i[S.lang].hook)}</strong><span>${hasVideo(i.id) ? `<b class="v">Video</b> ` : ""}${esc(i.src.author)}, ${esc(i.src.title)}</span></button></li>`).join("")}</ul>` : `<p class="lead">${filter.t === "saved" && !q ? t("noneSaved") : t("none")}</p>`;
}
function you() {
  const ids = Object.keys(S.seen).filter(id => byId[id]), hold = ids.filter(canRecall).length, week = [...Array(7)].map((_, k) => { const d = new Date(); d.setDate(d.getDate() - 6 + k); return [d, S.days[today(d)] || 0]; }), mx = Math.max(5, ...week.map(w => w[1]));
  const due = dueIds().length, rank = i => canRecall(i.id) ? 0 : S.seen[i.id] ? 1 : 2, cell = n => `<i class="${["full", "half", ""][n]}"></i>`;
  app.innerHTML = `<div class="page"><p class="big"><b>${ids.length}</b> ${t("met")(ids.length)}</p><p class="lead">${ids.length ? [t("hold")(hold), ...(due ? [t("due")(due)] : [])].join(", ") : t("nothing")}</p>${due ? `<a class="main" href="#/review">${t("review")}</a>` : ""}
    <div class="shelf">${Object.entries(TOPICS).map(([k, v]) => { const all = IDEAS.filter(i => i.topic === k); return `<div class="t-${k}"><span>${v[S.lang]}</span><p aria-hidden="true">${all.map(rank).sort().map(cell).join("")}</p><b>${all.filter(i => S.seen[i.id]).length}/${all.length}</b></div>`; }).join("")}</div>${ids.length ? `<p class="fine">${t("half")}</p>` : ""}
    <h3>${t("week")}</h3><div class="week">${week.map(([d, n]) => `<div><b>${n || ""}</b><i style="height:${n / mx * 72 + 2}px"></i><span>${d.toLocaleDateString("en-IN", { weekday: "short" })}</span></div>`).join("")}</div>
    <h3>${t("lang")}</h3>${langPicker()}<h3>${t("size")}</h3><div class="seg">${[3, 5, 8].map(n => `<button data-a="size" data-n="${n}" aria-pressed="${S.size === n}">${n}</button>`).join("")}</div><h3>${t("topics")}</h3>${topicPicker()}
    <p class="note">${t("local")}</p><div id="wipe"><button class="quiet" data-a="reset">${t("reset")}</button></div></div>`;
}

/* ---------- single idea sheet ---------- */
let lastFocus, sheetFrom = "";
function openIdea(id, from = "set") { // from: "set" (reread), "lib" (library, Next goes down the list) or "link" (someone shared it)
  if (!byId[id]) return; stopVoice(); if (!sheet.open) lastFocus = document.activeElement; sheetFrom = from;
  sheet.innerHTML = `<button class="x" data-a="close" aria-label="${t("close")}">${I("close")}</button>${from === "link" ? langSwitch() : ""}${ideaCard(id, { next: t(from === "set" ? "close" : "next") })}`;
  sheet.classList.toggle("back", from === "set"); if (!sheet.open) { sheet.showModal(); sheet.focus(); } const c = $(".card", sheet); wirePanels(c); requestAnimationFrame(() => c.classList.add("on")); const under = $("#feed .card.on"); if (under) stopVideo(under, true); playVideo(c); look(c);
}
function sheetNext() { const n = sheetFrom === "lib" && listed[listed.indexOf($(".card", sheet).dataset.id) + 1]; n ? openIdea(n, "lib") : sheet.close(); }
sheet.addEventListener("close", () => { stopVoice(); $$("video", sheet).forEach(v => v.pause()); sheet.innerHTML = ""; const under = $("#feed .card.on:not(.txt)"); if (under) playVideo(under); if (location.hash.startsWith("#/i/")) try { history.replaceState(null, "", "#/" + view); } catch (e) {} if (lastFocus && lastFocus.isConnected) lastFocus.focus({ preventScroll: true }); if (sheetFrom === "link") countOnce("started", "ever"); const c = $("#feed .card.on"); if (c) look(c); if (view === "you") render(); });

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
  const next = () => { if (card.closest("dialog")) return sheetNext(); const n = card.nextElementSibling; if (n) n.scrollIntoView({ behavior: "smooth" }); };
  ({
    start() { S.lang = b.dataset.l; S.started = true; S.guest = false; countOnce("started", "ever"); countOnce("started-" + S.lang, "ever"); view = "today"; buildSet(); render(); },
    lang() { S.lang = b.dataset.l; S.guest = false; if (S.set && !S.set.pos) S.set = null; persist(); render(); },
    other() { S.lang = S.lang === "en" ? "hi" : "en"; persist(); if (sheet.open) { const c = $(".card", sheet).dataset.id; render(); openIdea(c, "link"); } else { nav(); drawStory(); } },
    size() { S.size = +b.dataset.n; S.set = null; persist(); render(); },
    topic() { const k = b.dataset.t, on = S.topics.includes(k); if (on && S.topics.length === 1) return toast(t("keepOne")); S.topics = on ? S.topics.filter(x => x !== k) : [...S.topics, k]; S.set = null; persist(); b.setAttribute("aria-pressed", !on); },
    f() { filter.t = b.dataset.t; $$('[data-a="f"]').forEach(x => x.setAttribute("aria-pressed", x === b)); list(); },
    open() { openIdea(id, view === "library" ? "lib" : "set"); }, reread() { openIdea(id); }, close() { sheet.close(); }, next,
    fwd() { const p = $(".panels", card), n = Math.round(p.scrollLeft / p.clientWidth); n < 2 ? p.scrollTo({ left: (n + 1) * p.clientWidth, behavior: "smooth" }) : next(); },
    sopen() { fromSet = true; location.hash = "#/s/" + id; }, openstory() { location.hash = "#/s/" + id; },
    toset() { const n = S.set.items.findIndex(x => x.k === "story"); if (n >= 0 && S.set.pos <= n) S.set.pos = n + 1; persist(); location.hash = "#/today"; },
    vplay() { stopVoice(); playVideo(card, true); }, again() { playVideo(card, true); },
    sound() { const v = $("video", card); v.muted = !v.muted; S.loud = !v.muted; persist(); soundLabel(card, S.loud); if (v.paused) playVideo(card, true); },
    listen() { listen(card); }, share() { share(id); },
    snext() { stepStory(1); }, sprev() { stepStory(-1); },
    guess() { const bt = ST.s[S.lang].beats[ST.n], k = +b.dataset.n; $$(".sask button").forEach((x, j) => { x.disabled = true; x.classList.toggle("yes", j === bt.right); x.classList.toggle("mine", j === k); }); $(".sask").classList.add("did"); $(".sask").insertAdjacentHTML("afterend", `<div class="sgo"><p class="sreply" role="status">${esc(bt.r[k])}</p><button class="go1" data-a="snext">${t("goOn")}</button></div>`); const f = $(".sfwd"); f.hidden = false; f.focus({ preventScroll: true }); },
    async sshare() { const s = STORIES.find(x => x.id === id), text = s[S.lang].title + ". " + s[S.lang].point, url = location.href.split("#")[0] + "#/s/" + id; countOnce("shares", "day"); try { if (navigator.share) await navigator.share({ title: CONFIG.name, text, url }); else { await navigator.clipboard.writeText(text + " " + url); toast(t("copied")); } } catch (e) {} },
    save() { const on = S.saved.includes(id); S.saved = on ? S.saved.filter(x => x !== id) : [...S.saved, id]; persist(); $$(`.card[data-id="${id}"] [data-a="save"]`).forEach(x => { x.setAttribute("aria-pressed", !on); $("span", x).textContent = on ? t("save") : t("saved"); }); if (view === "library") list(); },
    pick() { const it = now().items[[...card.parentNode.children].indexOf(card)], n = +b.dataset.n; if (it.pick != null) return; it.pick = n; const i = byId[id], ok = n === i[S.lang].a; grade(id, ok);
      $$(".opts button", card).forEach(x => { x.disabled = true; if (+x.dataset.n === i[S.lang].a) x.classList.add("good"); else if (x === b) x.classList.add("bad"); }); $(".why", card).innerHTML = why(i, n); $('[data-a="next"]', card).focus({ preventScroll: true }); },
    more() { buildSet(); render(); },
    reset() { const w = $("#wipe"); w.innerHTML = `<p class="note">${t("resetQ")}</p><div class="row"><button class="go1" data-a="keep">${t("keep")}</button><button class="quiet" data-a="wipe">${t("wipe")}</button></div>`; w.dataset.at = Date.now(); w.scrollIntoView({ block: "end" }); $("button", w).focus({ preventScroll: true }); },
    keep() { render(); app.firstElementChild.scrollTop = 1e6; },
    wipe() { if (Date.now() - $("#wipe").dataset.at < 700) return; const { lang, first, fin, hits } = S; S = Object.assign(fresh(), { lang, first, fin, hits }); persist(); view = "today"; location.hash = "#/today"; render(); },
  })[a]?.();
});
document.addEventListener("keydown", e => {
  if (view === "stories" && $(".story[data-tap]")) { if (e.key === "ArrowRight" && !$(".sfwd").hidden) { e.preventDefault(); return stepStory(1); } if (e.key === "ArrowLeft") { e.preventDefault(); return stepStory(-1); } }
  if (e.target.matches("input") || !["today", "review", "reels"].includes(view) || sheet.open || !S.started) return; const f = $("#feed"); if (!f) return;
  const c = f.children[Math.round(f.scrollTop / f.clientHeight)], p = $(".panels", c);
  if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); const n = e.key === "ArrowDown" ? c.nextElementSibling : c.previousElementSibling; if (n) n.scrollIntoView({ behavior: "smooth" }); }
  if (p && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { e.preventDefault(); p.scrollBy({ left: (e.key === "ArrowRight" ? 1 : -1) * p.clientWidth, behavior: "smooth" }); }
});
function arrive(id) { // someone opened a shared link: no welcome screen, the shared thing is the start of their first set
  if (S.started) return; S.started = S.guest = true; countOnce("from-link", "ever"); buildSet(id); if (id) S.set.pos = 1; persist();
}
function route() {
  const [, a, b] = location.hash.split("/");
  if (a === "i" && byId[b]) { arrive(b); if (!app.children.length || document.body.dataset.view === "welcome") render(); return openIdea(b, "link"); }
  if (a === "s" && STORIES.some(x => x.id === b)) { arrive(); view = "stories"; if (sheet.open) sheet.close(); render(); return openStory(b); }
  if (a === "w" && STORIES.some(x => x.id === b && x.video)) { arrive(); view = "stories"; if (sheet.open) sheet.close(); render(); return watchStory(b); }
  view = ["today", "review", "reels", "stories", "library", "you"].includes(a) ? a : "today"; reelFrom = b || ""; fromSet = false; if (view !== "review") rev = null; if (sheet.open) sheet.close(); render();
}
document.addEventListener("visibilitychange", () => { if (document.hidden) return; countVisit(); if (S.started && view === "today" && !sheet.open && S.set && S.set.date !== today()) render(); }); // left open overnight
window.addEventListener("hashchange", route); route(); countVisit();
if ("serviceWorker" in navigator && !window.PREVIEW && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
