var C="jazdan-v2";
var F=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C}).map(function(n){return caches.delete(n)}))}));self.clients.claim()});
self.addEventListener("fetch",function(e){
 if(e.request.method!=="GET"||e.request.url.indexOf(self.location.origin)!==0)return;
 e.respondWith(fetch(e.request,{cache:"no-cache"}).then(function(n){
  if(n&&n.ok){var cp=n.clone();caches.open(C).then(function(c){c.put(e.request,cp)})}
  return n;
 }).catch(function(){return caches.match(e.request).then(function(r){return r||caches.match("index.html")})}));
});
