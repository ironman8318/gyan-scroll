const V = "gyan-fb0c76d9";
const FILES = ["./", "index.html", "style.css", "ideas-1.js", "ideas-2.js", "ideas-3.js", "ideas-4.js", "ideas-5.js", "ideas-6.js", "ideas.js", "audio.js", "video.js", "stories.js", "count.js", "art.js", "app.js", "reels/", "reels/reels.css", "reels/data.js", "reels/scenes.js", "reels/reels.js", "reels/fonts/dm-sans-latin-400-normal.woff2", "reels/fonts/dm-sans-latin-500-normal.woff2", "reels/fonts/dm-sans-latin-700-normal.woff2", "reels/fonts/dm-sans-latin-ext-400-normal.woff2", "reels/fonts/dm-sans-latin-ext-500-normal.woff2", "reels/fonts/dm-sans-latin-ext-700-normal.woff2", "reels/fonts/source-serif-4-latin-600-normal.woff2", "reels/fonts/source-serif-4-latin-ext-600-normal.woff2", "reels/img/body.webp", "reels/img/brow.webp", "reels/img/cabinT.webp", "reels/img/calmT.webp", "reels/img/car.webp", "reels/img/duskT.webp", "reels/img/eye.webp", "reels/img/front1.webp", "reels/img/front2.webp", "reels/img/grapes.webp", "reels/img/head.webp", "reels/img/lid.webp", "reels/img/rain.webp", "reels/img/redT.webp", "reels/img/shut.webp", "reels/img/sign.webp", "reels/img/street.webp", "reels/img/tail.webp", "reels/img/tree.webp", "reels/img/valleyT.webp", "reels/img/vine.webp", "reels/img/wheel.webp", "icon.svg", "manifest.webmanifest"];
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
