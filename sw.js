// Offline-Cache fuer die App-Dateien. Es werden KEINE Laufzettel-Daten gecacht oder versendet.
// Bei jeder Aenderung an index.html die Versionsnummer erhoehen, damit die iPhones die neue Fassung laden.
const CACHE='laufzettel-v5';
const FILES=["./", "index.html", "manifest.webmanifest", "fonts.css", "oswald-latin-500-normal.woff2", "oswald-latin-600-normal.woff2", "roboto-latin-300-normal.woff2", "roboto-latin-400-normal.woff2", "roboto-latin-500-normal.woff2", "roboto-latin-700-normal.woff2", "icon-192.png", "html2canvas.min.js", "jspdf.umd.min.js", "apple-touch-icon.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Netz zuerst, damit Updates sofort ankommen; ohne Netz aus dem Cache.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
