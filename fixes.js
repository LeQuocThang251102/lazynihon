/* LazyNihon – bản vá. Nạp SAU khối <script> chính, ngay trước </body>. */
(() => {
const $ = id => document.getElementById(id);
const on = (id, fn) => $(id)?.addEventListener('click', fn, true);

/* Trạng thái học: không tự bỏ thuộc; "Đã thuộc" xóa số lần sai */
setItemStatus = async function (id, status, extraWrong = 0) {
  const p = appState.items[id] || {};
  if (String(id).startsWith('read_') && p.status === status) status = 'new';
  appState.items[id] = { status, updatedAt: Date.now(),
    wrongCount: status === 'mastered' ? 0 : (p.wrongCount || 0) + extraWrong };
  await saveState();
  return status;
};
window.toggleItemStatus = async (id, status, tab, label) => {
  await setItemStatus(id, getItemStatus(id) === status ? 'new' : status);
  touchSession(tab || ui.tab, label);
  renderActiveTab();
};

/* Đồng bộ: bản mới hơn thắng (kể cả ghi chú) */
const merge0 = mergeCloudPayload;
mergeCloudPayload = function (cloud) {
  const s = cloud?.appState || {}, newer = {};
  for (const [id, v] of Object.entries(s.items || {}))
    if ((v.updatedAt || 0) > (appState.items[id]?.updatedAt || 0)) newer[id] = v;
  const notesNewer = (s.updatedAt || 0) > (appState.updatedAt || 0);
  let changed = merge0(cloud);
  for (const [id, v] of Object.entries(newer)) appState.items[id].wrongCount = v.wrongCount || 0;
  if (notesNewer) for (const k of ['kanjiNotes', 'grammarNotes'])
    if (s[k]) { appState[k] = { ...appState[k], ...s[k] }; changed = true; }
  return changed;
};

/* Luôn kéo và gộp trước khi đẩy; đọc lỗi thì KHÔNG ghi đè Drive */
const PENDING = 'LazyNihon_Pending', push0 = pushToDrive;
pushToDrive = async function (opts = {}) {
  const url = getDriveUrl();
  if (!url) return;
  localStorage.setItem(PENDING, '1');
  if (opts.keepalive) return; // gói dữ liệu quá lớn cho keepalive, để lần mở sau
  try {
    const r = await fetch(url + (url.includes('?') ? '&' : '?') + 't=' + Date.now(), { cache: 'no-store' });
    const cloud = JSON.parse(await r.text());
    if (!r.ok || cloud.error) throw new Error(cloud.error || r.status);
    mergeCloudPayload(cloud);
  } catch {
    setDrivePillStatus('connected', '☁️ Chưa lưu được Drive');
    return;
  }
  await push0(opts);
  if (!hasPendingDrivePush) localStorage.removeItem(PENDING);
};
window.addEventListener('load', () => { if (localStorage.getItem(PENDING)) scheduleDrivePush(); });

/* Bảo mật */
escapeHtml = s => String(s || '').replace(/\\/g, '＼').replace(/'/g, '’')
  .replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
const q = new URLSearchParams(location.search), d = q.get('drive');
if (d && d !== getDriveUrl() && !confirm('Link này muốn đồng bộ dữ liệu tới:\n' + d + '\n\nChỉ đồng ý nếu đây là link của bạn.'))
  history.replaceState({}, '', location.pathname);
$('input-pack-file').addEventListener('change', e => {
  if (!confirm('File .js có thể chạy mã. Bạn tin tưởng nguồn của file này?')) {
    e.stopImmediatePropagation(); e.target.value = '';
  }
}, true);
const bake0 = exportBakedHtml;
exportBakedHtml = function () {
  const g = getDriveUrl;
  document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.add('hidden'));
  getDriveUrl = () => '';
  try { bake0(); } finally { getDriveUrl = g; }
};
on('btn-show-qr', e => { // không gửi URL Drive cho dịch vụ tạo QR bên thứ ba
  e.stopImmediatePropagation();
  const u = $('input-drive-url').value.trim() || getDriveUrl();
  if (!u) return showToast('Hãy lưu URL Drive trước!');
  $('qr-link-input').value = location.href.split('?')[0] + '?drive=' + encodeURIComponent(u);
  $('qr-img').classList.add('hidden');
  $('qr-section').classList.remove('hidden');
});

/* Thi: không lộ đáp án, bỏ lựa chọn trùng, điểm đỗ theo cấp */
const render0 = renderExamQuestions;
renderExamQuestions = function () {
  render0();
  [...$('exam-questions-container').children].forEach((c, i) => {
    if (ui.activeExam.questions[i].qType === 'reading') c.querySelector('.btn-sm')?.remove();
  });
};
const start0 = startExam;
startExam = function (...a) {
  start0(...a);
  if (!ui.activeExam) return;
  const clean = s => String(s).replace(/\s*\([a-zāīūēō' -]*\)\s*$/i, '').trim();
  for (const x of ui.activeExam.questions) {
    if (x.qType === 'reading') { x.correctLabel = clean(x.correctLabel); x.options.forEach(o => o.label = clean(o.label)); }
    const seen = new Set([x.correctLabel]);
    x.options = x.options.filter(o => o.id === x.target.id || (!seen.has(o.label) && seen.add(o.label)));
  }
  renderExamQuestions();
};
const finish0 = finishExam;
finishExam = async function () {
  const lv = ui.activeExam?.title.match(/N[345]/g);
  await finish0();
  const pass = { N5: 80, N4: 90, N3: 95 }[lv?.length === 1 ? lv[0] : 'N4'];
  const score = parseInt($('exam-res-score').textContent, 10);
  $('exam-res-pass-badge').textContent = (score >= pass ? '🎉 Đạt mốc tham khảo' : '📌 Chưa đạt') + ` (cần ${pass}/180)`;
  $('exam-res-pass-badge').className = 'badge ' + (score >= pass ? 'badge-mastered' : 'badge-n4');
};
on('btn-exam-retry-wrong', e => {
  e.stopImmediatePropagation();
  const ids = new Set((ui.lastWrongPool || []).map(x => x.id));
  const items = buildDeckFromSource('weak').filter(x => ids.has(x.id));
  if (!items.length) return showToast('Không có câu sai để ôn.');
  switchTab('practice'); initPracticeDeck(items); toCards();
});

/* Nút Flashcard luôn mở đúng màn hình thẻ */
const toCards = () => document.querySelector('[data-prac-mode="flashcard"]').click();
['btn-n5-fc-group', 'btn-n4-fc-group', 'btn-n3-fc-group', 'btn-kana-fc']
  .forEach(id => $(id).addEventListener('click', () => setTimeout(() => { if (ui.tab === 'practice') toCards(); })));

/* Tìm kiếm không cần dấu */
const fold = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .normalize('NFC').replace(/đ/g, 'd').replace(/ou/g, 'o').replace(/uu/g, 'u');
const filter0 = getFilteredLevelItems;
getFilteredLevelItems = function (level) {
  const st = ui.levels[level], term = st.search;
  st.search = '';
  const list = filter0(level);
  st.search = term;
  const t = fold(term.trim());
  return t ? list.filter(i => fold([i.jp, i.reading, i.romaji, i.hanViet, i.meaning, i.char, i.on, i.kun, i.pattern, i.structure, i.topic].join(' ')).includes(t)) : list;
};

/* Chấm phát âm: nói thừa bị trừ điểm */
const eval0 = evaluatePronunciation;
evaluatePronunciation = function (t, r, h) {
  const res = eval0(t, r, h), n = s => normalizeJapaneseForMatch(s).length;
  const max = Math.max(n(t), n(r));
  if (n(h) > max) res.score = Math.round(res.score * max / n(h));
  return res;
};

/* Lỗi nội dung */
for (const d of SHADOWING_DIALOGUES.dlg_n3) for (const l of d.lines) l.reading = l.reading.replace('かさかさず', 'かかさず');
RADICALS_50.forEach(r => { if (r[0] === '病') r[0] = '疒'; });
KANJI_MNEMONICS['開'] = '門(cổng) + 开 (hai tay nhấc then) → MỞ cổng.';
KEISEI_FAMILIES[1][1] = 'ジ (待: タイ, 特: トク)';
KANJI_TWINS_GROUPS.forEach(g => { if (g.label.includes('Công / Lực')) g.label = 'Chùm nét dễ nhìn lướt'; });

if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
})();
