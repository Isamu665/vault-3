const CACHE = "vault-shell-3f181a3ac3e1";
const FILES = ["/vault-3/","/vault-3/index.html","/vault-3/manifest.json","/vault-3/icon.svg","/vault-3/icon-192.png","/vault-3/icon-512.png","/vault-3/icon-maskable.png","/vault-3/assets/AssistantChat-DaIpw7Pk.js","/vault-3/assets/BalanceLineChart-K4C1fQoL.js","/vault-3/assets/BarChart-D6BqKyKq.js","/vault-3/assets/Dashboard-B660V1FB.js","/vault-3/assets/index-B8wAwCtp.js","/vault-3/assets/index-BAAIqCRm.css","/vault-3/assets/LineChart-O5PsjGWa.js","/vault-3/assets/Patrimonio-agTkKRP3.js","/vault-3/assets/piggy-bank-7iDdlQ1A.js","/vault-3/assets/refresh-cw-kJBgz6QF.js","/vault-3/assets/Reports-Bhq7UrWh.js","/vault-3/assets/Simulacro-Y5luuFL9.js","/vault-3/assets/StatCard-8tyd-NSz.js"];
self.addEventListener("install", event => { event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES))); });
self.addEventListener("activate", event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith("vault-shell-") && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", event => {
 const url = new URL(event.request.url);
 if(event.request.method !== "GET" || url.origin !== self.location.origin || !url.pathname.startsWith("/vault-3/")) return;
 if(event.request.mode === "navigate") { event.respondWith(fetch(event.request).catch(() => caches.match("/vault-3/index.html"))); return; }
 if(FILES.includes(url.pathname)) event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
});