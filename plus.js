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

/* Tab N2, N1: dùng đúng khung và thẻ của N3 */
const view = { level: 'N2', t: 'vocab', q: '', st: 'all', sort: 'topic', max: 40 };
const INFO = { N2: ['📙', 'Trung Cao Cấp', '#7048b6'], N1: ['📓', 'Cao Cấp', '#9b1c4b'] };
const NAMES = { vocab: ['📙', 'Từ vựng'], kanji: ['漢', 'Chữ Hán Kanji'], grammar: ['📖', 'Ngữ pháp'] };
const KANA = 'あa いi うu えe おo かka きki くku けke こko さsa しshi すsu せse そso たta ちchi つtsu てte とto なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho まma みmi むmu めme もmo やya ゆyu よyo らra りri るru れre ろro わwa をo んn がga ぎgi ぐgu げge ごgo ざza じji ずzu ぜze ぞzo だda ぢji づzu でde どdo ばba びbi ぶbu べbe ぼbo ぱpa ぴpi ぷpu ぺpe ぽpo';
const R = Object.fromEntries(KANA.split(' ').map(x => [x[0], x.slice(1)]));
function romaji(kana = '') {
  let out = '', double = false;
  for (let i = 0; i < kana.length; i++) {
    if (kana[i] === 'っ') { double = true; continue; }
    let r = R[kana[i]] || kana[i];
    const y = { ゃ: 'a', ゅ: 'u', ょ: 'o' }[kana[i + 1]];
    if (y) { r = r.slice(0, -1) + (/(sh|ch|j)i$/.test(r) ? '' : 'y') + y; i++; }
    if (double) { r = r[0] + r; double = false; }
    out += r;
  }
  return out;
}
const full = x => ({ topic: NAMES[x._t][1], romaji: x._t === 'vocab' ? romaji(x.reading) : '', hanViet: '', on: '', kun: '', strokes: '', example: '', note: '', exJp: '', exVi: '', ...x });
const el = id => document.getElementById(id);
function draw() {
  const L = view.level, P = L.toLowerCase(), box = el('tab-' + P), [icon, name] = INFO[L], term = view.q.toLowerCase();
  const items = all().filter(x => x.level === L).map(full);
  box.querySelector('.section-title').textContent = `${icon} Giáo Trình JLPT ${L} (${name})`;
  box.querySelector('.section-sub').textContent = `Từ vựng, Chữ Hán Kanji và Ngữ pháp ${L}.`;
  el(`btn-${P}-fc-group`).textContent = `🗂️ Flashcard ${L} này`;
  for (const [t, [ic, label]] of Object.entries(NAMES)) {
    const b = el(`${P}-cat-${t}`);
    b.textContent = `${ic} ${label} ${L} (${items.filter(x => x._t === t).length})`;
    b.classList.toggle('active-' + P, t === view.t);
  }
  let list = items.filter(x => x._t === view.t && (view.st === 'all' || getItemStatus(x.id) === view.st)
    && Object.values(x).join(' ').toLowerCase().includes(term));
  if (view.sort === 'unlearned') list.sort((a, b) => (getItemStatus(a.id) === 'mastered') - (getItemStatus(b.id) === 'mastered'));
  if (view.sort === 'kana') list.sort((a, b) => (a.reading || a.on || a.pattern).localeCompare(b.reading || b.on || b.pattern, 'ja'));
  const shown = list.slice(0, view.max);
  el(`${P}-result-info`).textContent = `JLPT ${L} • ${NAMES[view.t][1]} • Hiển thị ${shown.length} / ${list.length} mục phù hợp.`;
  el(`${P}-list`).innerHTML = shown.map(x => renderItemCardHtml(x._t, x).replace(/badge-n5/g, 'badge-' + P)).join('')
    || '<p>Không có mục nào khớp. Thử đổi bộ lọc hoặc từ khóa.</p>';
  el(`btn-${P}-loadmore`).classList.toggle('hidden', list.length <= view.max);
}
const render2 = renderActiveTab;
renderActiveTab = function (...a) {
  const r = render2.apply(this, a);
  const tab = el('tab-' + view.level.toLowerCase());
  if (tab && !tab.classList.contains('hidden')) draw();
  return r;
};
/* Bộ Nhớ và dòng thống kê: thêm N2, N1 (dữ liệu nằm trong LN_HIGH, không nằm trong dataset) */
const HIGH = ['N2', 'N1'];
const stats = updateHeaderAndDatasetStats;
updateHeaderAndDatasetStats = function (...a) {
  stats.apply(this, a);
  const items = all(), n = (L, t) => items.filter(x => x.level === L && x._t === t).length;
  el('header-counts').textContent += HIGH.map(L => ` • ${L}: ${n(L, 'vocab')}t/${n(L, 'kanji')}K/${n(L, 'grammar')}G`).join('');
  let box = el('ds-count-high');
  if (!box) {
    el('ds-saved-meta').insertAdjacentHTML('beforebegin', '<div id="ds-count-high"></div>');
    box = el('ds-count-high');
  }
  box.textContent = HIGH.map(L => `${L}: ${n(L, 'vocab')} từ, ${n(L, 'kanji')} Kanji, ${n(L, 'grammar')} ngữ pháp`).join(' • ');
};
const memory = renderMemoryTab;
renderMemoryTab = function (...a) {
  memory.apply(this, a);
  const stat = el('memory-stats-grid'), list = el('memory-items-list');
  if (!stat || !list) return;
  const items = all();
  const boxes = HIGH.map(L => {
    const mine = items.filter(x => x.level === L), done = mine.filter(x => getItemStatus(x.id) === 'mastered').length;
    const pct = mine.length ? Math.round(done / mine.length * 100) : 0;
    return `<div class="stat-box"><div class="stat-num" style="color:${INFO[L][2]}">${done} / ${mine.length}</div>
      <div class="stat-lbl">${INFO[L][0]} JLPT ${L} (Tổng) (${pct}%)</div>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div></div>`;
  }).join('');
  stat.lastElementChild.insertAdjacentHTML('beforebegin', boxes); // đặt trước ô Đọc hiểu
  const picked = items.filter(x => (ui.memLevel === 'ALL' || x.level === ui.memLevel) && (ui.memFilter === 'mastered'
    ? getItemStatus(x.id) === 'mastered'
    : getItemStatus(x.id) === 'learning' || (appState.items[x.id]?.wrongCount || 0) > 0));
  list.innerHTML = picked.slice(0, 60).map(x => HIGH.includes(x.level)
    ? renderItemCardHtml(x._t, full(x)).replace(/badge-n5/g, 'badge-' + x.level.toLowerCase())
    : renderItemCardHtml(x._t, x)).join('')
    || '<div style="grid-column:1/-1;text-align:center;padding:26px;color:var(--muted)">Chưa có mục nào trong danh sách này.</div>';
};

window.addEventListener('load', () => {
  updateHeaderAndDatasetStats();
  renderActiveTab();
  for (const L of ['N2', 'N1']) {
    const p = L.toLowerCase(), box = el('tab-' + p);
    box.querySelectorAll(`#btn-${p}-exam-group, #${p}-topic, .btn-open-importer-trigger, .btn-open-ref-trigger`).forEach(x => x.remove());
    const show = () => { view.level = L; view.max = 40; draw(); };
    document.querySelectorAll(`.nav-btn[data-tab="${p}"]`).forEach(b => b.addEventListener('click', () => {
      document.querySelectorAll('.tab-panel').forEach(x => x.classList.toggle('hidden', x !== box));
      document.querySelectorAll('.nav-btn').forEach(x => x.classList.toggle('active', x.dataset.tab === p));
      for (const [id, k] of [['search', 'q'], ['status', 'st'], ['sort', 'sort']]) view[k] = el(`${p}-${id}`)?.value || (k === 'q' ? '' : view[k]);
      show();
    }));
    const filter = e => {
      const k = { [p + '-search']: 'q', [p + '-status']: 'st', [p + '-sort']: 'sort' }[e.target.id];
      if (k) { view[k] = e.target.value; view.max = 40; draw(); }
    };
    box.addEventListener('input', filter);
    box.addEventListener('change', filter);
    box.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.id.startsWith(p + '-cat-')) { view.t = b.id.slice(7); view.max = 40; draw(); }
      if (b.id === `btn-${p}-loadmore`) { view.max += 40; draw(); }
      if (b.id === `btn-${p}-fc-group`) { pref.level = L; pref.type = view.t; el('ln-fab').click(); }
    });
  }
});
})();
