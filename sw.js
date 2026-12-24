// Ưu tiên mạng, mất mạng thì dùng bản đã lưu
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open('lazynihon').then(c => c.put(r, copy)); }
    return res;
  }).catch(() => caches.match(r, { ignoreSearch: true })));
});

// Tải sẵn để học offline sau lần mở đầu
self.addEventListener('install', e => e.waitUntil(caches.open('lazynihon')
  .then(c => Promise.allSettled(['./', 'index.html', 'data-n2n1.js', 'data-n2-vocab-full.js', 'data-n2-kanji-full.js', 'data-n2-grammar-full.js', 'data-minna-reading-n4.js','data-minna-reading-n5.js','data-n3-kanji-grammar.js','data-n3-vocab-1.js','data-n3-vocab-2.js','data-n4-kanji-grammar.js','data-n4-vocab-1.js','data-n4-vocab-2.js','data-n5-kanji-grammar.js','data-n5-vocab.js','data-shadowing-reading.js','fixes.js','plus.js', 'extras.js', 'data-kanji-strokes.js', 'kanji-lab.js', 'study-lab.js', 'lab-ui.js', 'exam-bank.js'].map(u => c.add(u))))));
