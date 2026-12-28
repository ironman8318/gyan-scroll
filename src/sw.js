const V = "gyan-__V__";
const FILES = ["./", "index.html", "style.css", "ideas-1.js", "ideas-2.js", "ideas-3.js", "ideas-4.js", "ideas-5.js", "ideas-6.js", "ideas.js", "audio.js", "video.js", "stories.js", "count.js", "art.js", "app.js", "reels/", "reels/reels.css", "reels/data.js", "reels/scenes.js", "reels/reels.js", __RFILES__, "icon.svg", "manifest.webmanifest"];
// Fresh first, saved copy only when offline or very slow. Updates reload open pages once, so nobody is stuck on an old version.
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil((async () => {
  const old = (await caches.keys()).filter(x => x.startsWith("gyan-") && x !== V); await Promise.all(old.map(x => caches.delete(x))); await self.clients.claim();
  if (old.length) for (const w of await self.clients.matchAll({ type: "window" })) w.navigate(w.url).catch(() => {});
})()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  if (/\.(mp4|mp3)$/.test(e.request.url)) return; // these stream straight from the site
  const saved = () => caches.match(e.request, { ignoreSearch: true });
  e.respondWith((async () => {
    const net = fetch(e.request, e.request.mode === "navigate" ? {} : { cache: "no-cache" });
    const slow = new Promise(r => setTimeout(r, 3500)).then(saved);
    try { return await Promise.race([net, slow.then(r => r || net)]); } catch (x) { return (await saved()) || Response.error(); }
  })());
});
