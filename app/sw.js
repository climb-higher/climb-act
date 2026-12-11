/* Climb ACT service worker. CACHE includes CONTENT_VERSION so a content publish drops the old shell. */
importScripts("version.js");
var CACHE = "climb_act_" + (self.CONTENT_VERSION || "0");
var ASSETS = ["./", "./index.html", "./data.js", "./starter-data.js", "./bank.js", "./flags.js",
              "./version.js", "./generators.js", "./config.js", "./credits.html",
              "./manifest.webmanifest", "./privacy.html", "./terms.html", "./pledge.html",
              "./icon-192.png", "./icon-512.png", "./icon-maskable.png"];

function networkFirst(req){
  return fetch(req).then(function(resp){
    if(resp && resp.status===200 && resp.type==="basic"){
      var copy=resp.clone();
      caches.open(CACHE).then(function(c){ c.put(req, copy); });
    }
    return resp;
  }).catch(function(){
    return caches.match(req).then(function(cached){ return cached || caches.match("./index.html"); });
  });
}
function isFresh(url){
  return /\/(?:data|starter-data|version|bank|flags)\.js(?:\?|$)/.test(url)
    || /\/(?:index|credits)\.html(?:\?|$)/.test(url);
}

self.addEventListener("install", function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(ASSETS); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.map(function(k){ if(k!==CACHE) return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener("fetch", function(e){
  if(e.request.method!=="GET") return;
  var url=e.request.url;
  if(url.indexOf("http")!==0) return;
  if(e.request.mode==="navigate" || isFresh(url)){
    e.respondWith(networkFirst(e.request));
    return;
  }
  e.respondWith(
    caches.match(e.request).then(function(cached){
      if(cached) return cached;
      return fetch(e.request).then(function(resp){
        if(resp && resp.status===200 && resp.type==="basic"){ var copy=resp.clone(); caches.open(CACHE).then(function(c){ c.put(e.request, copy); }); }
        return resp;
      }).catch(function(){ return caches.match("./index.html"); });
    })
  );
});
