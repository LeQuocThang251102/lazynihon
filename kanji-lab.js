/* LazyNihon – Luyện Kanji: 7 cách học. Nạp SAU extras.js */
(() => {
const h = s => escapeHtml(s), $ = s => dlg.querySelector(s), SK = window.KANJI_STROKES || {};
const mix = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
const one = a => a[Math.random() * a.length | 0];
let level = 'N5', mode = 'on', cur = null, score = [0, 0], done = false;
const MODES = { on: 'Hán Việt → On', parts: 'Ghép bộ', write: 'Viết tay', cloze: 'Điền vào từ', twins: 'Chữ giống nhau', family: 'Họ chữ hôm nay', memo: 'Mẹo của tôi' };

const kanji = () => [...new Map([...dataset.kanji, ...(window.LN_HIGH || []).filter(x => x._t === 'kanji')].map(x => [x.char, x])).values()];
const words = () => [...dataset.vocab, ...(window.LN_HIGH || []).filter(x => x._t === 'vocab')];
const pool = () => kanji().filter(x => x.level === level);
const onList = x => String(x.on || '').split(/[、,\/・ ]+/).filter(v => /[ァ-ヶ]/.test(v));
const ending = hv => (String(hv).split(/[ ,/]/)[0].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/(ng|nh|ch|[ptcmn])$/) || ['nguyên âm'])[0];

/* Quy luật được đếm trực tiếp từ kho kanji, không viết cứng */
function rule(x) {
  const end = ending(x.hanViet), same = kanji().filter(k => ending(k.hanViet) === end && onList(k)[0]);
  const tail = {};
  for (const k of same) {
    const last = onList(k)[0].replace(/[.\-（）()]/g, '').slice(-1);
    const key = 'ウイクツキチン'.includes(last) ? '-' + last : 'âm ngắn';
    tail[key] = (tail[key] || 0) + 1;
  }
  const top = Object.entries(tail).sort((a, b) => b[1] - a[1]).slice(0, 2)
    .map(([k, n]) => `${k} (${Math.round(n / same.length * 100)}%)`).join(', ');
  return `Hán Việt đuôi “${end}”: âm On thường là ${top}, tính trên ${same.length} chữ.`;
}
const choices = (right, others) => mix([right, ...mix([...new Set(others)].filter(v => v && v !== right)).slice(0, 3)]);
const buttons = list => `<div class="kl-opts">${list.map(v => `<button data-pick="${h(v)}" lang="ja">${h(v)}</button>`).join('')}</div>`;
const after = () => `<div id="kl-fb" aria-live="polite"></div><button data-act="next">Câu khác</button>`;
const info = x => `<p><b lang="ja">${h(x.char)}</b> ${h(x.hanViet)}: ${h(x.meaning)}<br><small lang="ja">On: ${h(x.on || '—')} · Kun: ${h(x.kun || '—')}</small></p>`;
const memoOf = x => appState.kanjiNotes?.[x.char] || '';

const views = {
  on() {
    cur = one(pool().filter(x => onList(x).length));
    if (!cur) return;
    cur.answer = onList(cur)[0];
    return `<div class="kl-big" lang="ja">${h(cur.char)}</div><p><b>${h(cur.hanViet)}</b>: chọn âm On</p>${buttons(choices(cur.answer, pool().flatMap(x => onList(x).slice(0, 1))))}${after()}`;
  },
  parts() {
    cur = one(pool().filter(x => SK[x.char]?.[1].length > 1));
    if (!cur) return;
    cur.need = SK[cur.char][1]; cur.have = [];
    const extra = mix([...new Set(pool().flatMap(x => SK[x.char]?.[1] || []))].filter(p => !cur.need.includes(p))).slice(0, 4);
    return `<p>Ghép chữ <b>${h(cur.hanViet)}</b>: ${h(cur.meaning)}</p><div class="kl-big" id="kl-made" lang="ja">□</div>
      <p><small>Bấm lần lượt ${cur.need.length} mảnh theo thứ tự viết.</small></p>${buttons(mix([...cur.need, ...extra]))}${after()}`;
  },
  write() {
    cur = one(pool().filter(x => SK[x.char]));
    if (!cur) return;
    return `<p>Viết chữ <b>${h(cur.hanViet)}</b>: ${h(cur.meaning)} (${SK[cur.char][0].length} nét)</p>
      <div class="kl-pad"><svg id="kl-model" viewBox="0 0 109 109"></svg><canvas id="kl-cv" width="436" height="436" aria-label="Ô viết chữ"></canvas></div>
      <p id="kl-count">Bạn đã viết 0 nét</p><button data-act="model">Xem nét mẫu</button><button data-act="clear">Xóa</button>
      <button data-act="bad">Chưa nhớ</button><button data-act="next">Chữ khác</button>`;
  },
  cloze() {
    const map = new Map(pool().map(x => [x.char, x]));
    const list = words().flatMap(w => [...String(w.jp)].filter(c => map.has(c) && w.jp.length > 1).map(c => [w, map.get(c)]));
    if (!list.length) return;
    const [w, k] = one(list);
    cur = { ...k, answer: k.char, word: w };
    return `<div class="kl-big" lang="ja">${h(w.jp.replace(k.char, '□'))}</div><p><span lang="ja">${h(w.reading)}</span><br>${h(w.meaning)}</p>
      ${buttons(choices(k.char, pool().map(x => x.char).filter(c => !w.jp.includes(c))))}${after()}`;
  },
  twins() {
    const g = one(KANJI_TWINS_GROUPS), x = one(g.items);
    cur = { char: x.char, hanViet: x.hv, meaning: x.meaning, answer: x.char, hint: x.hint };
    return `<p>${h(g.label)}</p><p>Chữ nào là <b>${h(x.hv)}</b>: ${h(x.meaning)}?</p>${buttons(mix(g.items.map(i => i.char)))}${after()}`;
  },
  family() {
    const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
    const [name, on, list] = KEISEI_FAMILIES[day % KEISEI_FAMILIES.length];
    return `<h3 lang="ja">${h(name)}</h3><p>Phần chung gợi âm <b lang="ja">${h(on)}</b></p>
      ${String(list).split(/,\s*/).map(v => `<p class="kl-row" lang="ja">${h(v)}</p>`).join('')}<p><small>Mai sẽ có họ chữ khác.</small></p>`;
  },
  memo() {
    const list = pool();
    cur = list.find(x => x.char === cur?.char) || one(list);
    if (!cur) return;
    const mine = list.filter(memoOf);
    return `<select id="kl-char" aria-label="Chọn chữ">${list.map(x => `<option${x.char === cur.char ? ' selected' : ''} value="${h(x.char)}">${h(x.char)} ${h(x.hanViet)}</option>`).join('')}</select>
      <div class="kl-big" lang="ja">${h(cur.char)}</div>${info(cur)}<p><small>${h(cur.note || KANJI_MNEMONICS[cur.char] || '')}</small></p>
      <textarea id="kl-memo" rows="3" aria-label="Mẹo nhớ của bạn" placeholder="Tự nghĩ một câu chuyện để nhớ chữ này">${h(memoOf(cur))}</textarea>
      <button data-act="save">Lưu mẹo</button><div id="kl-fb" aria-live="polite">Bạn đã viết ${mine.length} mẹo ở ${level}.</div>`;
  }
};

document.head.insertAdjacentHTML('beforeend', `<style>
#kl{margin:auto;width:min(520px,94vw);max-height:92vh;border:1px solid #8886;border-radius:14px;padding:16px;text-align:center}
#kl::backdrop{background:#0008}
#kl button,#kl select,#kl textarea{font:inherit;color:inherit;background:transparent;border:1px solid #8888;border-radius:8px;padding:8px 11px;margin:3px}
#kl button{cursor:pointer}#kl option{color:#000}
#kl [aria-pressed=true]{background:#c93b2b;border-color:#c93b2b;color:#fff}
#kl textarea{width:100%;box-sizing:border-box;text-align:left}
#kl .kl-big{font-size:64px;line-height:1.3}
#kl .kl-opts button{font-size:22px;min-width:64px}
#kl .ok{outline:3px solid #2e9e5b}#kl .no{outline:3px solid #c93b2b}
#kl .kl-row{border-bottom:1px solid #8884;padding:6px;font-size:18px}
#kl .kl-pad{position:relative;width:min(300px,100%);aspect-ratio:1;margin:auto;border:1px dashed #8888}
#kl .kl-pad>*{position:absolute;inset:0;width:100%;height:100%}
#kl canvas{touch-action:none;cursor:crosshair}
</style>`);
document.body.insertAdjacentHTML('beforeend', '<dialog id="kl"></dialog>');
const dlg = document.getElementById('kl');
let strokes = 0, pen = null;

function draw() {
  done = false; strokes = 0;
  dlg.innerHTML = `<div><select id="kl-level" aria-label="Cấp độ">${['N5', 'N4', 'N3', 'N2', 'N1'].map(l => `<option${l === level ? ' selected' : ''}>${l}</option>`).join('')}</select>
    <button data-act="close">Đóng</button></div>
    <div>${Object.entries(MODES).map(([k, v]) => `<button data-mode="${k}" aria-pressed="${k === mode}">${v}</button>`).join('')}</div>
    ${views[mode]() || '<p>Cấp này chưa đủ dữ liệu cho bài này. Hãy chọn cấp khác.</p>'}
    <p><small id="kl-score">Đúng ${score[0]}/${score[1]}</small></p>`;
  if ($('#kl-cv')) pad();
}
function pad() {
  const cv = $('#kl-cv'), g = cv.getContext('2d');
  const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 436 / r.width, (e.clientY - r.top) * 436 / r.height]; };
  g.lineWidth = 14; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = getComputedStyle(document.body).color;
  cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); pen = at(e); g.beginPath(); g.moveTo(...pen); };
  cv.onpointermove = e => { if (pen) { g.lineTo(...at(e)); g.stroke(); } };
  cv.onpointerup = cv.onpointercancel = () => { if (pen) $('#kl-count').textContent = `Bạn đã viết ${++strokes} nét`; pen = null; };
}
function model() {
  const svg = $('#kl-model');
  svg.innerHTML = SK[cur.char][0].map(d => `<path d="${d}" fill="none" stroke="#c93b2b" stroke-width="3" stroke-linecap="round" opacity=".55"/>`).join('');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  [...svg.children].forEach((p, i) => {
    const n = p.getTotalLength();
    p.style.strokeDasharray = n;
    p.animate([{ strokeDashoffset: n }, { strokeDashoffset: 0 }], { duration: 450, delay: i * 500, fill: 'backwards' });
  });
}
async function result(ok) {
  if (done) return;
  done = true; score[1]++; if (ok) score[0]++;
  $('#kl-score').textContent = `Đúng ${score[0]}/${score[1]}`;
  const fb = $('#kl-fb');
  if (fb) fb.innerHTML = `<p><b>${ok ? 'Đúng' : 'Chưa đúng'}</b></p>${info(cur)}${mode === 'on' ? `<p><small>${h(rule(cur))}</small></p>` : ''}
    <p><small>${h(memoOf(cur) || cur.hint || cur.note || '')}</small></p>`;
  if (!ok && cur.id) await setItemStatus(cur.id, 'learning', 1);
}
dlg.addEventListener('change', e => {
  if (e.target.id === 'kl-level') { level = e.target.value; cur = null; draw(); }
  if (e.target.id === 'kl-char') { cur = { char: e.target.value }; draw(); }
});
dlg.addEventListener('click', async e => {
  const b = e.target.closest('button');
  if (!b) return;
  const { mode: m, act, pick } = b.dataset;
  if (m) { mode = m; cur = null; draw(); }
  if (act === 'close') dlg.close();
  if (act === 'next') { cur = null; draw(); }
  if (act === 'model') model();
  if (act === 'clear') { $('#kl-cv').width = 436; strokes = 0; $('#kl-count').textContent = 'Bạn đã viết 0 nét'; pad(); }
  if (act === 'bad') { model(); await result(false); b.textContent = 'Đã đưa vào danh sách ôn'; }
  if (act === 'save') {
    (appState.kanjiNotes ||= {})[cur.char] = $('#kl-memo').value.trim();
    appState.updatedAt = Date.now();
    await saveState();
    $('#kl-fb').textContent = 'Đã lưu mẹo.';
  }
  if (pick && !done) {
    if (mode !== 'parts') {
      const ok = pick === cur.answer;
      b.className = ok ? 'ok' : 'no';
      dlg.querySelector(`[data-pick="${CSS.escape(cur.answer)}"]`).className = 'ok';
      return result(ok);
    }
    cur.have.push(pick); b.disabled = true;
    $('#kl-made').textContent = cur.have.join(' + ');
    if (cur.have.length === cur.need.length) {
      const ok = cur.have.join() === cur.need.join();
      $('#kl-made').textContent += ' = ' + cur.char;
      result(ok);
    }
  }
});
window.addEventListener('keydown', e => { if (dlg.open && e.key !== 'Escape' && e.key !== 'Tab') e.stopPropagation(); }, true);
window.addEventListener('load', () => setTimeout(() => {
  const last = document.querySelector('.nav-btn[data-tab="memory"]');
  const b = Object.assign(document.createElement('button'), { type: 'button', className: 'nav-btn', textContent: '✍️ Luyện Kanji' });
  b.onclick = () => {
    const c = getComputedStyle(document.body);
    Object.assign(dlg.style, { background: c.backgroundColor, color: c.color });
    draw(); dlg.showModal();
  };
  last.before(b);
}));
})();
