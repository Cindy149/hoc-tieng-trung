// Lưu app vào máy để học được khi không có mạng. Đổi VERSION mỗi lần cập nhật.
const VERSION = "v1";
const FILES = ["./", "index.html", "manifest.webmanifest", "js/data.js", "js/app.js", "js/hanzi-writer.min.js", "icons/icon-192.png", "icons/icon-512.png",  "chars/一.json",  "chars/三.json",  "chars/不.json",  "chars/中.json",  "chars/书.json",  "chars/二.json",  "chars/人.json",  "chars/休.json",  "chars/你.json",  "chars/公.json",  "chars/写.json",  "chars/十.json",  "chars/去.json",  "chars/口.json",  "chars/右.json",  "chars/司.json",  "chars/吃.json",  "chars/名.json",  "chars/回.json",  "chars/在.json",  "chars/多.json",  "chars/大.json",  "chars/天.json",  "chars/女.json",  "chars/好.json",  "chars/学.json",  "chars/家.json",  "chars/小.json",  "chars/少.json",  "chars/左.json",  "chars/年.json",  "chars/开.json",  "chars/我.json",  "chars/日.json",  "chars/是.json",  "chars/月.json",  "chars/有.json",  "chars/来.json",  "chars/水.json",  "chars/生.json",  "chars/白.json",  "chars/百.json",  "chars/目.json",  "chars/看.json",  "chars/米.json",  "chars/红.json",  "chars/走.json",  "chars/路.json",  "chars/身.json",  "chars/问.json",  "chars/雨.json",  "chars/黑.json"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin === location.origin) {
    // Mạng trước để luôn có bản mới, mất mạng thì lấy bản đã lưu
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
  } else if (/fonts\.(googleapis|gstatic)\.com/.test(url.host)) {
    e.respondWith(caches.match(e.request).then(m => m || fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); return r; })));
  }
});
