/* LazyNihon – Luyện câu: sắp xếp câu ★, trợ từ, ngữ pháp dễ nhầm, chạm từ khi đọc, nghe rảnh tay */
(() => {
const h = s => escapeHtml(s), mix = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
const one = a => a[Math.random() * a.length | 0];
const of = t => [...dataset[t], ...(window.LN_HIGH || []).filter(x => x._t === t)];
let level = 'N5', mode = 'order', cur, score = [0, 0], done, playing = false, lock;
const seg = new Intl.Segmenter('ja', { granularity: 'word' });
const tokens = s => [...seg.segment(s)].map(x => x.segment);
const sentences = () => [...of('grammar'), ...of('vocab')].filter(x => x.level === level)
  .map(x => ({ ja: x.exJp || x.exampleJp || x.example, vi: x.exVi || x.exampleVi || '' })).filter(x => x.ja);

/* Gộp trợ từ, đuôi câu (toàn hiragana) vào từ đứng trước */
const chunks = s => tokens(s.replace(/[。！？\s]+$/, '')).reduce((a, t) => {
  if (a.length && (/^[ぁ-ゖー、]+$/.test(t) || (/^[一-鿿]$/.test(a[a.length - 1]) && /^[一-鿿]/.test(t)))) a[a.length - 1] += t; else a.push(t);
  return a;
}, []);

/* [mẫu A, khác biệt, mẫu B, khác biệt, câu hỏi, đúng: 0 hoặc 1] */
const PAIRS = [
  ['かねる', 'khó mà làm được (từ chối lịch sự)', 'かねない', 'có thể dẫn đến chuyện xấu', 'その件はお答えし＿＿。', 0],
  ['かねる', 'khó mà làm được', 'かねない', 'có thể dẫn đến chuyện xấu', '無理をすると病気になり＿＿。', 1],
  ['うちに', 'tranh thủ khi còn đang', '間に', 'trong suốt khoảng thời gian, không có ý tranh thủ', '熱い＿＿食べてください。', 0],
  ['わけがない', 'không thể nào', 'わけではない', 'không hẳn là', '嫌いな＿＿が、あまり食べない。', 1],
  ['ようにする', 'cố gắng duy trì thói quen', 'ようになる', 'trở nên, thay đổi trạng thái', '練習して、泳げる＿＿。', 1],
  ['ために', 'mục đích, động từ có chủ ý', 'ように', 'mong đạt trạng thái, động từ khả năng hoặc phủ định', '忘れない＿＿メモする。', 1],
  ['一方だ', 'chỉ ngày càng theo một chiều', 'つつある', 'đang dần biến đổi (đi với ます bỏ ます)', '景気は回復し＿＿。', 1],
  ['ばかりに', 'chỉ vì mà bị hậu quả xấu', 'だけに', 'chính vì vậy nên càng', '一言言った＿＿、けんかになった。', 0],
  ['おかげで', 'nhờ, kết quả tốt', 'せいで', 'tại, kết quả xấu', '雨の＿＿試合が中止になった。', 1],
  ['ざるを得ない', 'đành phải', 'ずにはいられない', 'không kìm được', 'この曲を聞くと、踊ら＿＿。', 1],
  ['ものの', 'tuy đã nhưng kết quả không như mong đợi', 'ものだから', 'thanh minh lý do', '電車が遅れた＿＿、遅刻しました。', 1]
];
const PART = ['は', 'が', 'を', 'に', 'で', 'と', 'へ', 'も', 'から'];
const near = { は: ['が', 'も'], が: ['は', 'も'], に: ['へ'], へ: ['に'] };
const opts = list => `<div>${list.map(v => `<button data-pick="${h(v)}" lang="ja">${h(v)}</button>`).join('')}</div>`;

const views = {
  order() {
    const list = sentences().map(x => ({ ...x, c: chunks(x.ja) })).filter(x => x.c.length >= 4);
    if (!list.length) return;
    cur = one(list);
    const start = Math.random() * (cur.c.length - 3) | 0;
    cur.need = cur.c.slice(start, start + 4); cur.have = [];
    const star = `<span class="sl-slot">＿</span><span class="sl-slot">＿</span><span class="sl-slot">★</span><span class="sl-slot">＿</span>`;
    return `<p class="sl-q" lang="ja">${h(cur.c.slice(0, start).join(''))} ${star} ${h(cur.c.slice(start + 4).join(''))}。</p>
      <p><small>${h(cur.vi)}<br>Bấm 4 mảnh theo đúng thứ tự.</small></p>${opts(mix(cur.need))}`;
  },
  particle() {
    const list = [];
    for (const s of sentences()) {
      const t = tokens(s.ja);
      t.forEach((p, i) => { if (PART.includes(p) && /[一-鿿ァ-ヶ]/.test(t[i - 1] || '')) list.push({ ...s, t, i }); });
    }
    if (!list.length) return;
    cur = one(list); cur.answer = cur.t[cur.i];
    const wrong = mix(PART.filter(p => p !== cur.answer && !near[cur.answer]?.includes(p))).slice(0, 3);
    return `<p class="sl-q" lang="ja">${h(cur.t.map((w, i) => i === cur.i ? '（　）' : w).join(''))}</p><p><small>${h(cur.vi)}</small></p>${opts(mix([cur.answer, ...wrong]))}`;
  },
  pairs() {
    const p = one(PAIRS), [a, av, b, bv, q, i] = p;
    cur = { answer: i ? b : a, why: `～${a}: ${av}. ～${b}: ${bv}.`, ja: q.replace('＿＿', i ? b : a) };
    return `<p class="sl-q" lang="ja">${h(q)}</p>${opts([a, b])}`;
  },
  listen() {
    return `<p>Đọc lần lượt 20 từ ${level}: từ, nghĩa, rồi câu ví dụ. Hãy giữ màn hình sáng khi nghe.</p>
      <button data-act="play">${playing ? 'Dừng' : 'Bắt đầu nghe'}</button><p class="sl-q" id="sl-now" aria-live="polite"></p>`;
  }
};

document.head.insertAdjacentHTML('beforeend', `<style>
#sl,#sl-tip{border:1px solid #8886;border-radius:14px;padding:16px;text-align:center}
#sl{margin:auto;width:min(540px,94vw);max-height:92vh}#sl::backdrop{background:#0008}
#sl button,#sl select,#sl-tip button{font:inherit;color:inherit;background:transparent;border:1px solid #8888;border-radius:8px;padding:8px 12px;margin:3px;cursor:pointer}
#sl option{color:#000}#sl [aria-pressed=true]{background:#c93b2b;color:#fff}
#sl .sl-q{font-size:22px;line-height:1.9}#sl .sl-slot{display:inline-block;min-width:2em;border-bottom:2px solid;margin:0 3px}
#sl .ok{outline:3px solid #2e9e5b}#sl .no{outline:3px solid #c93b2b}
#sl-tip{position:fixed;left:50%;transform:translateX(-50%);bottom:80px;z-index:950;width:min(420px,92vw);box-shadow:0 6px 24px #0005}
</style>`);
document.body.insertAdjacentHTML('beforeend', '<dialog id="sl"></dialog><div id="sl-tip" hidden></div>');
const dlg = document.getElementById('sl'), tip = document.getElementById('sl-tip');
const MODES = { order: 'Sắp xếp câu ★', particle: 'Trợ từ', pairs: 'Ngữ pháp dễ nhầm', listen: 'Nghe rảnh tay' };
function stop() { playing = false; speechSynthesis.cancel(); lock?.release(); lock = null; }
function draw() {
  done = false;
  dlg.innerHTML = `<div><select aria-label="Cấp độ">${['N5', 'N4', 'N3', 'N2', 'N1'].map(l => `<option${l === level ? ' selected' : ''}>${l}</option>`).join('')}</select><button data-act="close">Đóng</button></div>
    <div>${Object.entries(MODES).map(([k, v]) => `<button data-mode="${k}" aria-pressed="${k === mode}">${v}</button>`).join('')}</div>
    ${views[mode]() || '<p>Cấp này chưa đủ câu. Hãy chọn cấp khác.</p>'}<div id="sl-fb" aria-live="polite"></div>
    ${mode === 'listen' ? '' : `<button data-act="next">Câu khác</button><p><small id="sl-score">Đúng ${score[0]}/${score[1]}</small></p>`}`;
}
function answer(ok, html) {
  done = true; score[1]++; if (ok) score[0]++;
  dlg.querySelector('#sl-fb').innerHTML = `<p><b>${ok ? 'Đúng' : 'Chưa đúng'}</b></p>${html}`;
  dlg.querySelector('#sl-score').textContent = `Đúng ${score[0]}/${score[1]}`;
}
const speak = (text, lang) => new Promise(res => {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang; u.rate = .9; u.onend = u.onerror = res;
  speechSynthesis.speak(u);
});
async function play() {
  playing = true; draw();
  lock = await navigator.wakeLock?.request('screen').catch(() => null);
  const run = lock, list = mix(of('vocab').filter(x => x.level === level)).slice(0, 20);
  for (const x of list) {
    for (const [text, lang] of [[x.reading || x.jp, 'ja-JP'], [x.meaning, 'vi-VN'], [x.exJp || x.example, 'ja-JP']]) {
      if (!playing || !dlg.open || run !== lock) return;
      const now = dlg.querySelector('#sl-now');
      if (now) now.textContent = `${x.jp} (${x.reading}): ${x.meaning}`;
      if (text) await speak(text, lang);
      await new Promise(r => setTimeout(r, 600));
    }
  }
  stop(); draw();
}
dlg.addEventListener('close', stop);
dlg.addEventListener('change', e => { stop(); level = e.target.value; draw(); });
dlg.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const { mode: m, act, pick } = b.dataset;
  if (m) { stop(); mode = m; draw(); }
  if (act === 'close') dlg.close();
  if (act === 'next') draw();
  if (act === 'play') { if (playing) { stop(); draw(); } else play(); }
  if (!pick || done) return;
  if (mode === 'order') {
    b.disabled = true; cur.have.push(pick);
    dlg.querySelectorAll('.sl-slot')[cur.have.length - 1].textContent = pick;
    if (cur.have.length === 4) answer(cur.have.join('') === cur.need.join(''), `<p lang="ja">${h(cur.ja)}<br>★ là <b>${h(cur.need[2])}</b></p>`);
  } else {
    const ok = pick === cur.answer;
    b.className = ok ? 'ok' : 'no';
    dlg.querySelector(`[data-pick="${CSS.escape(cur.answer)}"]`).className = 'ok';
    answer(ok, `<p lang="ja">${h(cur.ja)}</p><p><small>${h(cur.why || (ok ? '' : 'Câu gốc dùng ' + cur.answer))}</small></p>`);
  }
});
window.addEventListener('keydown', e => { if (dlg.open && e.key !== 'Escape' && e.key !== 'Tab') e.stopPropagation(); }, true);

/* Chạm vào chữ trong bài đọc: tìm từ dài nhất trong kho chứa vị trí chạm */
let index, hit;
function lookup(text, at) {
  if (!index) {
    index = new Map();
    for (const x of of('vocab')) {
      index.set(x.jp, x);
      if (/[一-鿿].*[うくぐすつぬぶむるい]$/.test(x.jp) && !index.has(x.jp.slice(0, -1))) index.set(x.jp.slice(0, -1), x); // thể chia
    }
  }
  for (let len = 12; len > 0; len--)
    for (let s = Math.max(0, at - len + 1); s <= at; s++) {
      const w = text.slice(s, s + len);
      if (index.has(w) && (w.length > 1 || /[一-鿿]/.test(w))) return index.get(w);
    }
}
document.getElementById('tab-reading').addEventListener('click', e => {
  if (e.target.closest('button,select,input,label,a,rt')) return;
  const p = document.caretPositionFromPoint?.(e.clientX, e.clientY), r = !p && document.caretRangeFromPoint?.(e.clientX, e.clientY);
  const node = p ? p.offsetNode : r?.startContainer, off = p ? p.offset : r?.startOffset;
  if (node?.nodeType !== 3) return;
  const block = node.parentElement.closest('p,li,h2,h3') || node.parentElement.closest('div');
  const walk = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
  let text = '', at = -1, n;
  while ((n = walk.nextNode())) {
    if (n.parentElement.closest('rt,rp,button')) continue; // bỏ furigana
    if (n === node) at = text.length + Math.min(off, n.length - 1);
    text += n.data;
  }
  hit = at >= 0 && lookup(text, at);
  tip.hidden = !hit;
  if (!hit) return;
  const c = getComputedStyle(document.body);
  Object.assign(tip.style, { background: c.backgroundColor, color: c.color });
  tip.innerHTML = `<p><b lang="ja">${h(hit.jp)}</b> <span lang="ja">${h(hit.reading)}</span><br>${h(hit.hanViet)} ${h(hit.meaning)}</p>
    <button data-t="say">Nghe</button><button data-t="add">Thêm vào ôn</button><button data-t="x">Đóng</button>`;
});
tip.addEventListener('click', async e => {
  const t = e.target.dataset.t;
  if (t === 'x') tip.hidden = true;
  if (t === 'say') speakJP(hit.reading || hit.jp);
  if (t === 'add') {
    (appState.srs ||= {})[hit.id.replace(/^s_/, '') + '|' + hit.jp] = { iv: 0, due: Date.now(), at: Date.now() };
    await saveState();
    e.target.textContent = 'Đã thêm'; e.target.disabled = true;
  }
});
document.addEventListener('click', e => { if (e.target.closest('.nav-btn')) tip.hidden = true; });

window.addEventListener('load', () => setTimeout(() => {
  const b = Object.assign(document.createElement('button'), { type: 'button', className: 'nav-btn', textContent: '🧩 Luyện câu' });
  b.onclick = () => {
    const c = getComputedStyle(document.body);
    Object.assign(dlg.style, { background: c.backgroundColor, color: c.color });
    draw(); dlg.showModal();
  };
  document.querySelector('.nav-btn[data-tab="memory"]').before(b);
}));
})();
