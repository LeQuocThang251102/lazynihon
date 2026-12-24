/* LazyNihon – Ngân hàng đề theo dạng JLPT (tự tạo từ kho dữ liệu). Nạp SAU lab-ui.js */
(() => {
const SETS = { N5: 40, N4: 40, N3: 40, N2: 40, N1: 5 };
const h = s => escapeHtml(s), of = (t, L) => [...dataset[t], ...(window.LN_HIGH || []).filter(x => x._t === t)].filter(x => x.level === L);
const KEY = 'LazyNihon_ExamBank';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
let level = 'N5', no = 0, quiz = [], picks = [], timer, left = 0;

/* Số ngẫu nhiên có hạt giống: "Đề 7" lần nào mở cũng giống nhau (khi kho dữ liệu không đổi) */
let seed = 1;
const rnd = () => (seed = seed * 48271 % 2147483647) / 2147483647;
const mix = a => a.map(x => [rnd(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
const make = (type, q, right, wrong, x, why) => {
  const w = mix([...new Set(wrong)].filter(v => v && v !== right)).slice(0, 3);
  return w.length === 3 && { type, q, right, opts: mix([right, ...w]), id: x.id, why };
};
const seg = new Intl.Segmenter('ja', { granularity: 'word' });
const chunks = s => [...seg.segment(s.replace(/[。！？\s]+$/, ''))].reduce((a, { segment: t }) => {
  if (a.length && (/^[ぁ-ゖー、]+$/.test(t) || (/^[一-鿿]$/.test(a[a.length - 1]) && /^[一-鿿]/.test(t)))) a[a.length - 1] += t; else a.push(t);
  return a;
}, []);
const ex = x => x.exJp || x.exampleJp || x.example || '';
const vi = x => x.exVi || x.exampleVi || '';

function build(L, n) {
  seed = (n * 7919 + Number(L[1]) * 104729) % 2147483646 + 1;
  const high = new Set((window.LN_HIGH || []).filter(x => x._t === 'vocab').map(x => x.jp));
  const V = of('vocab', L).filter(x => !(L === 'N5' || L === 'N4') || !high.has(x.jp)), G = of('grammar', L), K = V.filter(x => /[一-鿿]/.test(x.jp) && x.reading);
  const take = (list, count, fn) => {
    const out = [];
    for (const x of mix(list)) { if (out.length === count) break; const q = fn(x); if (q) out.push(q); }
    return out;
  };
  /* Đáp án nhiễu: ưu tiên mục giống nhau (đuôi, độ dài, chung chữ) */
  const alike = (x, list, f) => {
    const score = y => (f(y).slice(-1) === f(x).slice(-1)) * 2 + (f(y).length === f(x).length) + [...x.jp].filter(c => /[一-鿿]/.test(c) && y.jp.includes(c)).length * 3;
    return mix(list.filter(y => y !== x && y.reading !== x.reading && y.meaning !== x.meaning))
      .sort((a, b) => score(b) - score(a)).slice(0, 6).map(f);
  };
  const core = x => String(x.pattern).replace(/[〜～]/g, '').replace(/（.*?）|\(.*?\)/g, '').split(/[\/・]/)[0].trim();
  const cores = G.map(core).filter(Boolean);
  return [
    ...take(K, 8, x => make('問題1 Cách đọc kanji', `「${x.jp}」の読み方は？`, x.reading, alike(x, K, y => y.reading), x, x.meaning)),
    ...take(K, 7, x => make('問題2 Cách viết', `「${x.reading}」（${x.meaning}）を漢字で書くと？`, x.jp, alike(x, K, y => y.jp), x, x.meaning)),
    ...take(V.filter(x => ex(x).includes(x.jp) && x.jp.length > 1), 7, x => make('問題3 Từ theo ngữ cảnh', ex(x).replace(x.jp, '（　　）'), x.jp, alike(x, V, y => y.jp), x, vi(x))),
    ...take(G.filter(x => core(x).length > 1 && ex(x).includes(core(x))), 6, x => make('問題4 Ngữ pháp', ex(x).replace(core(x), '（　　）'), core(x), cores, x, `${x.pattern}: ${x.meaning}`)),
    ...take([...G, ...V].filter(x => chunks(ex(x)).length >= 4), 4, x => {
      const c = chunks(ex(x)), s = rnd() * (c.length - 3) | 0, four = c.slice(s, s + 4);
      return make('問題5 Câu ★ (mảnh ở ô thứ 3)', `${c.slice(0, s).join('')} ＿ ＿ ★ ＿ ${c.slice(s + 4).join('')}\n【${mix(four).join(' ／ ')}】`, four[2], four, x, ex(x));
    })
  ];
}

document.head.insertAdjacentHTML('beforeend', `<style>
.eb-switch{display:inline-flex;gap:4px;padding:4px;margin-bottom:16px;border-radius:12px;background:#8881}
.eb-switch button,#eb button,#eb-dlg button{font:inherit;color:inherit;background:transparent;border:1.5px solid #8884;border-radius:10px;padding:7px 14px;cursor:pointer}
.eb-switch button{border:0;font-weight:700}
.eb-switch [aria-pressed=true],#eb [aria-pressed=true],#eb .go{background:#2f4a7c;color:#fff}
#exam-lobby.bank>:not(.eb-switch,#eb){display:none!important}
#exam-lobby:not(.bank)>#eb{display:none}
#eb .bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
#eb .go{margin-left:auto;font-weight:700}
#eb .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(58px,1fr));gap:8px;margin:14px 0 8px}
#eb .grid button{display:flex;flex-direction:column;align-items:center;justify-content:center;height:54px;padding:2px;font-weight:700}
#eb .grid small{font-size:11px;font-weight:400}
#eb .grid .pass{background:#2e9e5b22;border-color:#2e9e5b}#eb .grid .fail{background:#c93b2b1c;border-color:#c93b2b}
#eb p{font-size:13px;opacity:.75;margin:8px 0 0}
#eb-dlg{margin:auto;width:min(760px,96vw);height:min(820px,94dvh);max-height:none;padding:0;border:0;border-radius:18px;box-shadow:0 24px 70px #0007}
#eb-dlg::backdrop{background:#101828b0;backdrop-filter:blur(4px)}
#eb-dlg header{position:sticky;top:0;z-index:1;padding:12px 18px;background:#2f4a7c;color:#fff}
#eb-dlg header div{display:flex;gap:10px;align-items:center;justify-content:space-between}
#eb-dlg header button{color:#fff;border-color:#fff6}
#eb-time{font-size:20px;font-weight:700;font-variant-numeric:tabular-nums}
#eb-dlg progress{display:block;width:100%;height:6px;margin-top:10px;accent-color:#ffd166}
#eb-dlg fieldset{border:1px solid #8883;border-radius:14px;margin:14px 16px;padding:16px;background:#8880d}
#eb-dlg fieldset small{display:inline-block;padding:2px 10px;border-radius:99px;background:#2f4a7c22;font-weight:700}
#eb-dlg .q{font-size:21px;line-height:1.7;white-space:pre-line;margin:10px 0 12px;font-family:"Yu Mincho","Hiragino Mincho ProN",serif}
#eb-dlg .opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:8px}
#eb-dlg label{display:flex;gap:10px;align-items:center;border:1.5px solid #8885;border-radius:12px;padding:11px 14px;cursor:pointer;font-size:17px}
#eb-dlg label:has(input:checked){border-color:#2f4a7c;background:#2f4a7c1c}
#eb-dlg label:has(input:focus-visible){outline:3px solid #2f4a7c}
#eb-dlg label.ok{background:#2e9e5b;border-color:#2e9e5b;color:#fff}#eb-dlg label.no{background:#c93b2b;border-color:#c93b2b;color:#fff}
#eb-dlg .why{margin-top:8px;font-size:14px}
#eb-dlg .submit{display:block;margin:18px auto;padding:12px 40px;background:#c93b2b;border-color:#c93b2b;color:#fff;font-weight:700}
</style>`);
document.body.insertAdjacentHTML('beforeend', '<dialog id="eb-dlg"></dialog>');
const dlg = document.getElementById('eb-dlg');
const lobby = document.getElementById('exam-lobby');
const host = Object.assign(document.createElement('div'), { id: 'eb' });
const tabs = Object.assign(document.createElement('div'), { className: 'eb-switch' });
tabs.innerHTML = '<button type="button" data-v="" aria-pressed="true">Đề có sẵn</button><button type="button" data-v="bank" aria-pressed="false">📚 Ngân hàng đề</button>';
lobby.prepend(tabs);
lobby.append(host);
tabs.addEventListener('click', e => {
  const v = e.target.dataset.v;
  if (v === undefined) return;
  lobby.classList.toggle('bank', v === 'bank');
  [...tabs.children].forEach(b => b.setAttribute('aria-pressed', b === e.target));
});

function list() {
  const best = load(), nums = Array.from({ length: SETS[level] }, (_, i) => i + 1);
  const next = nums.find(n => !best[level + '-' + n]) || 1;
  const done = nums.filter(n => best[level + '-' + n]).length;
  host.innerHTML = `<div class="bar">${Object.keys(SETS).map(l => `<button type="button" data-l="${l}" aria-pressed="${l === level}">${l}</button>`).join('')}
    <button type="button" class="go" data-n="${next}">Làm đề ${next} →</button></div>
    <div class="grid">${nums.map(n => {
      const r = best[level + '-' + n], [a, b] = (r || '').split('/');
      return `<button type="button" data-n="${n}" title="Đề ${n}" class="${r ? (a / b >= .6 ? 'pass' : 'fail') : ''}">${n}${r ? `<small>${r}</small>` : ''}</button>`;
    }).join('')}</div>
    <p>Đã làm ${done}/${nums.length} đề ${level}. Xanh: đúng từ 60%. Đỏ: cần làm lại. Đề tạo tự động theo dạng JLPT, 25 phút.</p>`;
}
const clock = () => `${left / 60 | 0}:${String(left % 60).padStart(2, '0')}`;
function open(n) {
  no = n; quiz = build(level, n); picks = []; left = 25 * 60;
  const c = getComputedStyle(document.body);
  Object.assign(dlg.style, { background: c.backgroundColor, color: c.color });
  dlg.innerHTML = `<header><div><b>${level}・Đề ${n}</b><span id="eb-time">${clock()}</span><button data-a="close">Đóng</button></div><progress max="${quiz.length}" value="0" aria-label="Số câu đã chọn"></progress></header>
    ${quiz.map((q, i) => `<fieldset><small>${q.type}</small><div class="q" lang="ja">${i + 1}. ${h(q.q)}</div>
      <div class="opts">${q.opts.map((o, j) => `<label lang="ja"><input type="radio" name="eb${i}" value="${j}">${h(o)}</label>`).join('')}</div><div class="why"></div></fieldset>`).join('')}
    <button class="submit" data-a="submit">Nộp bài</button>`;
  dlg.showModal(); dlg.scrollTop = 0;
  const end = Date.now() + left * 1000;
  clearInterval(timer);
  timer = setInterval(() => {
    left = Math.max(0, Math.round((end - Date.now()) / 1000));
    dlg.querySelector('#eb-time').textContent = clock();
    if (!left) submit();
  }, 1000);
}
async function submit() {
  clearInterval(timer);
  let right = 0;
  const wrong = [];
  dlg.querySelectorAll('fieldset').forEach((f, i) => {
    const q = quiz[i], chosen = f.querySelector('input:checked');
    const ok = chosen && q.opts[chosen.value] === q.right;
    if (ok) right++; else wrong.push(q.id);
    f.querySelectorAll('input').forEach(r => {
      r.disabled = true;
      if (q.opts[r.value] === q.right) r.parentElement.className = 'ok';
      else if (r.checked) r.parentElement.className = 'no';
    });
    f.querySelector('.why').textContent = q.why || '';
  });
  const result = `${right}/${quiz.length}`, all = load();
  all[level + '-' + no] = result;
  try { localStorage.setItem(KEY, JSON.stringify(all)); } catch {}
  dlg.querySelector('.submit').remove();
  dlg.querySelector('#eb-time').textContent = `Đúng ${result}`;
  dlg.scrollTop = 0;
  list();
  for (const id of wrong) await setItemStatus(id, 'learning', 1);
}
host.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b?.dataset.l) { level = b.dataset.l; list(); }
  if (b?.dataset.n) open(+b.dataset.n);
});
dlg.addEventListener('click', e => {
  const a = e.target.dataset.a;
  if (a === 'close') dlg.close();
  if (a === 'submit' && (dlg.querySelectorAll('input:checked').length === quiz.length || e.target.dataset.sure)) submit();
  else if (a === 'submit') { e.target.dataset.sure = 1; e.target.textContent = 'Còn câu bỏ trống. Bấm lần nữa để nộp'; }
});
dlg.addEventListener('change', () => { dlg.querySelector('progress').value = dlg.querySelectorAll('input:checked').length; });
dlg.addEventListener('close', () => clearInterval(timer));
window.addEventListener('keydown', e => { if (dlg.open && e.key !== 'Escape' && e.key !== 'Tab') e.stopPropagation(); }, true);
window.addEventListener('load', list);
})();
