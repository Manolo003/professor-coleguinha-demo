/* Professor Particular — service worker
   App shell em cache (offline); áudio/vídeo em runtime cache sob demanda
   (nunca no precache: vídeo tem 10+ MB). Pyodide e links externos: rede. */
var CACHE = 'professor-particular-v16';
var AUDIO_CACHE = 'professor-particular-audio-v1'; // nome mantido: preserva áudios já salvos
var SHELL = [
  '.',
  'index.html',
  'app.css',
  'data.js',
  'app.js',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png'
];

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(SHELL.map(function (u) {
        return c.add(u).catch(function () { /* segue sem ele */ });
      }));
    })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) {
        return k !== CACHE && k !== AUDIO_CACHE;
      }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

function rangeResponse(full, rangeHeader) {
  return full.clone().arrayBuffer().then(function (buf) {
    var m = /bytes=(\d*)-(\d*)/.exec(rangeHeader || '');
    var total = buf.byteLength;
    var start = m && m[1] ? parseInt(m[1], 10) : 0;
    var end = m && m[2] ? parseInt(m[2], 10) : total - 1;
    if (start > end || start >= total) {
      return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } });
    }
    end = Math.min(end, total - 1);
    return new Response(buf.slice(start, end + 1), {
      status: 206,
      headers: {
        'Content-Type': full.headers.get('Content-Type') || 'video/mp4',
        'Content-Range': 'bytes ' + start + '-' + end + '/' + total,
        'Accept-Ranges': 'bytes',
        'Content-Length': String(end - start + 1)
      }
    });
  });
}

self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (url.origin !== self.location.origin) return;

  var isMedia = /\/(audio|video)\//.test(url.pathname) ||
    /\.(mp3|m4a|ogg|wav|mp4|webm)$/i.test(url.pathname);
  if (isMedia) {
    var range = e.request.headers.get('range');
    e.respondWith(
      caches.open(AUDIO_CACHE).then(function (c) {
        return c.match(e.request.url, { ignoreSearch: true }).then(function (hit) {
          if (hit) return range ? rangeResponse(hit, range) : hit;
          if (range) {
            // streaming: rede direto (faststart), sem baixar o arquivo inteiro
            // nem poluir o cache com resposta parcial 206.
            return fetch(e.request);
          }
          // pedido completo (ex.: download): guarda pra offline e devolve
          return fetch(e.request).then(function (res) {
            if (res.ok && res.status === 200) c.put(e.request.url, res.clone());
            return res;
          });
        });
      })
    );
    return;
  }

  // App shell: cache primeiro, atualiza em segundo plano (stale-while-revalidate)
  e.respondWith(
    caches.open(CACHE).then(function (c) {
      return c.match(e.request, { ignoreSearch: true }).then(function (hit) {
        var net = fetch(e.request).then(function (res) {
          if (res.ok) c.put(e.request, res.clone());
          return res;
        }).catch(function () { return hit; });
        return hit || net;
      });
    })
  );
});
// Atualização automática e silenciosa: skipWaiting + clients.claim.
