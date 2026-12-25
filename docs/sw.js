const V = "gyan-7e58f2a6";
const FILES = ["./", "index.html", "style.css", "ideas-1.js", "ideas-2.js", "ideas-3.js", "ideas-4.js", "ideas-5.js", "ideas-6.js", "ideas.js", "audio.js", "video.js", "art.js", "app.js", "anek-latin.woff2", "icon.svg", "manifest.webmanifest"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("gyan-") && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  if (/\.mp4$/.test(e.request.url)) return; // videos stream straight from the site
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
