/* LazyNihon – Ôn hôm nay: lặp lại ngắt quãng, gõ đáp án, nghe, chuỗi ngày, sao lưu. Nạp SAU fixes.js */
(() => {
const DAY = 864e5, key = (t = Date.now()) => new Date(t).toLocaleDateString('sv');
const S = () => (appState.srs ||= {}), D = () => (appState.days ||= {}), N = () => (appState.news ||= {});
const pref = Object.assign({ level: 'N5', type: 'vocab', mode: 'see', fresh: 10 }, JSON.parse(localStorage.getItem('LN_review') || '{}'));

/* Giữ lịch ôn khi nạp lại, đồng bộ Drive hoặc nhập bản sao lưu */
const merge = mergeCloudPayload;
mergeCloudPayload = function (c) {
  let changed = merge(c);
  for (const [id, v] of Object.entries(c?.appState?.srs || {}))
    if (v.at > (S()[id]?.at || 0)) { S()[id] = v; changed = true; }
  for (const [name, get] of [['days', D], ['news', N]])
    for (const [d, n] of Object.entries(c?.appState?.[name] || {}))
      if (n > (get()[d] || 0)) { get()[d] = n; changed = true; }
  return changed;
};

const all = () => [...new Map(['vocab', 'kanji', 'grammar'].flatMap(t => [...dataset[t], ...(window.LN_HIGH || []).filter(x => x._t === t)].map(x => {
  const k = x.id.replace(/^s_/, '') + '|' + (x.jp || x.char || x.pattern); // có mục trùng id nhưng khác nội dung
  return [k, { ...x, _t: t, _k: k }];
}))).values()];
const due = () => all().filter(x => S()[x._k]?.due <= Date.now()).sort((a, b) => S()[a._k].due - S()[b._k].due);
const freshList = () => all().filter(x => x.level === pref.level && x._t === pref.type && !S()[x._k] && getItemStatus(x.id) !== 'mastered')
  .slice(0, Math.max(0, pref.fresh - (N()[key()] || 0)));
const streak = () => {
  let t = Date.now(), n = 0;
  if (!D()[key(t)]) t -= DAY;
  while (D()[key(t)]) { n++; t -= DAY; }
  return n;
};

document.head.insertAdjacentHTML('beforeend', `<style>
#ln-fab{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:900;padding:12px 18px;border:0;border-radius:999px;background:#c93b2b;color:#fff;font-weight:700;cursor:pointer}
#ln-dlg{width:min(520px,94vw);max-height:90vh;border:1px solid #8885;border-radius:14px;padding:18px;text-align:center}
#ln-dlg::backdrop{background:#0008}
#ln-dlg button,#ln-dlg select,#ln-dlg input{font:inherit;padding:9px 12px;margin:4px;border:1px solid #8888;border-radius:8px;background:transparent;color:inherit;cursor:pointer}
#ln-dlg option{color:#000}
#ln-dlg .q{font-size:clamp(28px,8vw,48px);margin:18px 0}
#ln-dlg .main{background:#c93b2b;color:#fff;border-color:#c93b2b}
</style>`);
document.body.insertAdjacentHTML('beforeend', '<button id="ln-fab">Ôn hôm nay</button><dialog id="ln-dlg"></dialog>');
const dlg = document.getElementById('ln-dlg'), h = s => escapeHtml(s);
let queue = [], cur = null, shown = false;

const sel = (k, opts) => `<select data-pref="${k}">${opts.map(([v, l]) => `<option value="${v}"${String(pref[k]) === String(v) ? ' selected' : ''}>${l}</option>`).join('')}</select>`;
function home(note = '') {
  cur = null;
  dlg.innerHTML = `<h2>Ôn hôm nay</h2>${note && `<p>${note}</p>`}
  <p>Chuỗi ${streak()} ngày. Đã ôn ${D()[key()] || 0} lượt hôm nay.<br>${due().length} mục đến hạn, ${freshList().length} mục mới.</p>
  ${sel('level', [['N5', 'N5'], ['N4', 'N4'], ['N3', 'N3'], ['N2', 'N2'], ['N1', 'N1']])}
  ${sel('type', [['vocab', 'Từ vựng'], ['kanji', 'Kanji'], ['grammar', 'Ngữ pháp']])}
  ${sel('mode', [['see', 'Nhìn chữ'], ['hear', 'Nghe'], ['type', 'Gõ cách đọc']])}
  ${sel('fresh', [5, 10, 20, 30].map(n => [n, n + ' mục mới/ngày']))}
  <p><button class="main" data-act="start">Bắt đầu</button><button data-act="close">Đóng</button></p>
  <p><button data-act="save">Tải bản sao lưu tiến độ</button><button data-act="load">Khôi phục</button></p>`;
}
const front = x => x.jp || x.char || x.pattern;
const say = () => speakJP(cur.reading || cur.char || cur.jp || cur.pattern);
function next() {
  cur = queue.shift(); shown = false;
  if (!cur) return home('Xong lượt này. Hẹn gặp lại vào lần ôn tới.');
  const hear = pref.mode === 'hear';
  dlg.innerHTML = `<small>Còn ${queue.length + 1} mục</small>
  <div class="q" lang="ja">${hear ? '🔊' : h(front(cur))}</div>
  ${pref.mode === 'type' && cur._t !== 'grammar' ? '<input id="ln-in" placeholder="Gõ kana hoặc romaji rồi Enter" autocomplete="off" autocapitalize="off">' : ''}
  <div id="ln-ans"><button class="main" data-act="show">Xem đáp án</button></div>
  <button data-act="say">Nghe lại</button><button data-act="home">Dừng</button>`;
  if (hear) say();
  dlg.querySelector('#ln-in')?.focus();
}
const norm = s => String(s || '').toLowerCase().replace(/ō/g, 'ou').replace(/ū/g, 'uu').replace(/ā/g, 'aa').replace(/ē/g, 'ee').replace(/ī/g, 'ii')
  .replace(/[\s.。、～~\-'!?！？()（）]/g, '').replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96));
function show() {
  if (shown) return;
  shown = true;
  const input = dlg.querySelector('#ln-in');
  let verdict = '';
  if (input?.value.trim()) {
    const ok = [cur.jp, cur.reading, cur.romaji, cur.on, cur.kun].filter(Boolean)
      .flatMap(v => String(v).split(/[、,\/・;]/))
      .flatMap(v => [v, v.replace(/[(（].*?[)）]/g, '')]).map(norm).includes(norm(input.value));
    verdict = `<p><b>${ok ? 'Đúng' : 'Chưa đúng'}</b></p>`;
  }
  dlg.querySelector('.q').textContent = front(cur);
  const read = cur.reading || [cur.on, cur.kun].filter(Boolean).join(' / ') || cur.structure;
  dlg.querySelector('#ln-ans').innerHTML = `${verdict}<p lang="ja">${h(read)} ${h(cur.romaji)}</p><p><b>${h(cur.hanViet)}</b> ${h(cur.meaning)}</p>
  <p lang="ja">${h(cur.exJp || cur.exampleJp || cur.example)}<br>${h(cur.exVi || cur.exampleVi)}</p>
  ${['Quên', 'Khó', 'Nhớ', 'Dễ'].map((l, i) => `<button data-grade="${i}">${i + 1}. ${l}</button>`).join('')}`;
  if (pref.mode !== 'hear') say();
}
async function grade(g) {
  if (!cur || !shown) return;
  const x = cur, old = S()[x._k], iv = old?.iv || 0;
  const days = [0, Math.max(1, Math.round(iv * 1.2)), Math.max(2, Math.round(iv * 2.5)), Math.max(4, iv * 4)][g];
  cur = null;
  if (!old) N()[key()] = (N()[key()] || 0) + 1;
  D()[key()] = (D()[key()] || 0) + 1;
  S()[x._k] = { iv: days, due: Date.now() + days * DAY, at: Date.now() };
  if (!g) queue.push(x);
  await setItemStatus(x.id, days >= 21 ? 'mastered' : 'learning', g ? 0 : 1);
  next();
}

document.getElementById('ln-fab').onclick = () => {
  const c = getComputedStyle(document.body);
  Object.assign(dlg.style, { background: c.backgroundColor, color: c.color });
  home(); dlg.showModal();
};
dlg.addEventListener('change', e => {
  const k = e.target.dataset.pref;
  if (!k) return;
  pref[k] = k === 'fresh' ? +e.target.value : e.target.value;
  localStorage.setItem('LN_review', JSON.stringify(pref));
  home();
});
dlg.addEventListener('click', e => {
  const { act, grade: g } = e.target.dataset;
  if (g) grade(+g);
  if (act === 'start') { queue = [...due(), ...freshList()]; next(); }
  if (act === 'show') show();
  if (act === 'say') say();
  if (act === 'home') home();
  if (act === 'close') { dlg.close(); renderActiveTab(); }
  if (act === 'save') {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ appState })], { type: 'application/json' }));
    a.download = `LazyNihon-tien-do-${key()}.json`;
    a.click();
  }
  if (act === 'load') {
    const f = Object.assign(document.createElement('input'), { type: 'file', accept: '.json' });
    f.onchange = async () => {
      try {
        const data = JSON.parse(await f.files[0].text());
        if (!data.appState) throw 0;
        mergeCloudPayload(data); await saveState(); home('Đã khôi phục tiến độ.');
      } catch { home('Không đọc được file. Hãy chọn file .json đã tải từ đây.'); }
    };
    f.click();
  }
});
/* Phím tắt: Enter/Space xem đáp án, 1–4 chấm. Chặn phím tắt của trang phía sau */
window.addEventListener('keydown', e => {
  if (!dlg.open) return;
  if (e.key !== 'Escape' && e.key !== 'Tab') e.stopPropagation();
  if (!cur || e.target.closest('button,select')) return;
  if (!shown && (e.key === 'Enter' || (e.key === ' ' && e.target.id !== 'ln-in'))) { e.preventDefault(); show(); }
  else if (shown && /^[1-4]$/.test(e.key)) { e.preventDefault(); grade(e.key - 1); }
}, true);
/* Sửa id trùng: mục mẫu có sẵn đổi sang s_..., chép trạng thái đã học sang */
function fixIds() {
  for (const [t, starter] of [['vocab', STARTER_VOCAB], ['kanji', STARTER_KANJI], ['grammar', STARTER_GRAMMAR]]) {
    const front = x => x.jp || x.char || x.pattern, mine = new Map(starter.map(x => [x.id, front(x)])), count = {};
    for (const x of dataset[t]) count[x.id] = (count[x.id] || 0) + 1;
    dataset[t] = dataset[t].map(x => {
      if (count[x.id] < 2 || mine.get(x.id) !== front(x)) return x;
      const id = 's_' + x.id;
      if (appState.items[x.id]) appState.items[id] ||= { ...appState.items[x.id] };
      return { ...x, id };
    });
  }
}
const render = renderActiveTab;
renderActiveTab = function (...a) { fixIds(); return render.apply(this, a); };

/* Tab N2, N1: danh sách có tìm kiếm */
function list(level, term = '') {
  const t = term.toLowerCase();
  dlg.querySelector('#ln-list').innerHTML = all().filter(x => x.level === level && Object.values(x).join(' ').toLowerCase().includes(t))
    .map(x => `<p style="text-align:left"><b lang="ja">${h(front(x))}</b> <span lang="ja">${h(x.reading || [x.on, x.kun].filter(Boolean).join(' / ') || x.structure)}</span><br>${h(x.hanViet)} ${h(x.meaning)}
    <button data-say="${h(x.reading || x.kun || x.on || x.exampleJp)}">Nghe</button><button data-known="${h(x.id)}" data-level="${level}">${getItemStatus(x.id) === 'mastered' ? '✓ Đã thuộc' : 'Đánh dấu thuộc'}</button></p>`).join('');
}
function openLevel(level) {
  const c = getComputedStyle(document.body);
  Object.assign(dlg.style, { background: c.backgroundColor, color: c.color });
  cur = null;
  dlg.innerHTML = `<h2>JLPT ${level}</h2><input id="ln-find" data-level="${level}" placeholder="Tìm từ, kanji, nghĩa">
  <p><button class="main" data-review="${level}">Ôn ${level}</button><button data-act="close">Đóng</button></p><div id="ln-list"></div>`;
  list(level);
  if (!dlg.open) dlg.showModal();
}
dlg.addEventListener('input', e => { if (e.target.id === 'ln-find') list(e.target.dataset.level, e.target.value); });
dlg.addEventListener('click', async e => {
  const { say: word, known, level, review } = e.target.dataset;
  if (word) speakJP(word);
  if (review) { pref.level = review; home(); }
  if (known) {
    await setItemStatus(known, getItemStatus(known) === 'mastered' ? 'new' : 'mastered');
    list(level, dlg.querySelector('#ln-find').value);
  }
});
window.addEventListener('load', () => {
  const last = [...document.querySelectorAll('.nav-btn[data-tab="n3"]')];
  for (const b of last) b.insertAdjacentHTML('afterend', ['N2', 'N1'].map(l => `<button type="button" class="nav-btn" data-high="${l}">JLPT ${l}</button>`).join(''));
  document.querySelectorAll('[data-high]').forEach(b => b.onclick = () => openLevel(b.dataset.high));
});
})();
