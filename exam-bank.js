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
  const highK = new Set((window.LN_HIGH || []).filter(x => x._t === 'kanji').map(x => x.char));
  const kana = v => /^[ぁ-ゖァ-ヺー～〜・（）() 、]+$/.test(v || '');
  const V = of('vocab', L).filter(x => kana(x.reading) && !/[A-Za-zÀ-ỹ]{2}/.test(x.jp) && (!(L === 'N5' || L === 'N4') || !(high.has(x.jp) || highK.has(x.jp))));
  const G = of('grammar', L), K = V.filter(x => /[一-鿿]/.test(x.jp));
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
  const jpOnly = v => /^[ぁ-ゖァ-ヺー一-鿿々、 ]+$/.test(v); // bỏ tiêu đề mẫu có tiếng Việt
  const cores = G.map(core).filter(jpOnly);
  return [
    ...take(K, 8, x => make('問題1 Cách đọc kanji', `「${x.jp}」の読み方は？`, x.reading, alike(x, K, y => y.reading), x, x.meaning)),
    ...take(K, 7, x => make('問題2 Cách viết', `「${x.reading}」（${x.meaning}）を漢字で書くと？`, x.jp, alike(x, K, y => y.jp), x, x.meaning)),
    ...take(V.filter(x => ex(x).includes(x.jp) && x.jp.length > 1), 7, x => make('問題3 Từ theo ngữ cảnh', ex(x).replace(x.jp, '（　　）'), x.jp, alike(x, V, y => y.jp), x, vi(x))),
    ...take(G.filter(x => jpOnly(core(x)) && core(x).length > 1 && ex(x).includes(core(x))), 6, x => make('問題4 Ngữ pháp', ex(x).replace(core(x), '（　　）'), core(x), cores, x, `${x.pattern}: ${x.meaning}`)),
    ...take([...G, ...V].filter(x => chunks(ex(x)).length >= 4), 4, x => {
      const c = chunks(ex(x)), s = rnd() * (c.length - 3) | 0, four = c.slice(s, s + 4);
      return make('問題5 Câu ★ (mảnh ở ô thứ 3)', `${c.slice(0, s).join('')} ＿ ＿ ★ ＿ ${c.slice(s + 4).join('')}\n【${mix(four).join(' ／ ')}】`, four[2], four, x, ex(x));
    })
  ];
}

document.head.insertAdjacentHTML('beforeend', `<style>
.eb-switch{display:inline-flex;gap:4px;padding:4px;margin-bottom:16px;border-radius:12px;background:#8881}
.eb-switch button,#eb button{font:inherit;color:inherit;background:transparent;border:1.5px solid #8884;border-radius:10px;padding:7px 14px;cursor:pointer}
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
#tab-exam:not(.eb-run)>#eb-run{display:none}
#eb p{font-size:13px;opacity:.75;margin:8px 0 0}
#tab-exam.eb-run>:not(#eb-run){display:none!important}
#eb-run .quiz-opt.selected{border-color:#2f4a7c;background:#2f4a7c;color:#fff}
#eb-run .quiz-opt.ok{background:#2e9e5b;border-color:#2e9e5b;color:#fff}
#eb-run .quiz-opt.no{background:#c93b2b;border-color:#c93b2b;color:#fff}
#eb-run .jp{font-size:20px;font-weight:800;margin-bottom:6px;white-space:pre-line}
</style>`);
const tab = document.getElementById('tab-exam');
const run = Object.assign(document.createElement('div'), { id: 'eb-run', className: 'card' });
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
  run.innerHTML = `<div class="section-head"><div><h2 class="section-title">Ngân hàng đề ${level} – Đề ${n}</h2>
      <p class="section-sub" id="eb-meta" aria-live="polite">0 / ${quiz.length} câu đã chọn đáp án</p></div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span class="badge badge-n4" id="eb-time" style="font-size:13.5px;padding:6px 12px">⏱ ${clock()}</span>
      <button type="button" class="btn btn-success btn-sm" data-a="submit">✓ Nộp bài</button><button type="button" class="btn btn-outline btn-sm" data-a="close">Thoát</button></div></div>
    <div style="display:flex;flex-direction:column;gap:12px">${quiz.map((q, i) => `<div class="card" data-q="${i}" style="background:var(--card-alt);margin-bottom:0;padding:14px">
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px"><span class="badge badge-hv">Câu ${i + 1}</span><span style="font-size:12px;color:var(--muted)">${q.type}</span></div>
      <div class="jp" lang="ja">${h(q.q)}</div>
      <div class="quiz-options">${q.opts.map((o, j) => `<button type="button" class="quiz-opt" data-o="${j}" lang="ja">${String.fromCharCode(65 + j)}. ${h(o)}</button>`).join('')}</div>
      <div class="why section-sub"></div></div>`).join('')}</div>`;
  tab.classList.add('eb-run');
  run.scrollIntoView();
  const end = Date.now() + left * 1000;
  clearInterval(timer);
  timer = setInterval(() => {
    left = Math.max(0, Math.round((end - Date.now()) / 1000));
    run.querySelector('#eb-time').textContent = `⏱ ${clock()}`;
    if (!left) submit();
  }, 1000);
}
async function submit() {
  clearInterval(timer);
  let right = 0;
  const wrong = [];
  quiz.forEach((q, i) => {
    const card = run.querySelector(`[data-q="${i}"]`), ok = q.opts[picks[i]] === q.right;
    if (ok) right++; else wrong.push(q.id);
    card.querySelectorAll('.quiz-opt').forEach((b, j) => {
      b.disabled = true;
      b.classList.remove('selected');
      if (q.opts[j] === q.right) b.classList.add('ok');
      else if (picks[i] === j) b.classList.add('no');
    });
    card.querySelector('.why').textContent = q.why || '';
  });
  const result = `${right}/${quiz.length}`, all = load();
  all[level + '-' + no] = result;
  try { localStorage.setItem(KEY, JSON.stringify(all)); } catch {}
  run.querySelector('[data-a=submit]').remove();
  run.querySelector('[data-a=close]').textContent = '← Về danh sách đề';
  run.querySelector('#eb-time').textContent = `Đúng ${result}`;
  run.querySelector('#eb-meta').textContent = `Bạn đúng ${result} câu (${Math.round(right / quiz.length * 100)}%).`;
  run.scrollIntoView();
  list();
  for (const id of wrong) await setItemStatus(id, 'learning', 1);
}
host.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b?.dataset.l) { level = b.dataset.l; list(); }
  if (b?.dataset.n) open(+b.dataset.n);
});
run.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const { a, o } = b.dataset;
  if (a === 'close') { clearInterval(timer); tab.classList.remove('eb-run'); run.innerHTML = ''; }
  if (a === 'submit') {
    if (picks.filter(p => p !== undefined).length === quiz.length || b.dataset.sure) submit();
    else { b.dataset.sure = 1; b.textContent = 'Còn câu trống, bấm lần nữa'; }
  }
  if (o !== undefined) {
    const card = b.closest('[data-q]');
    picks[card.dataset.q] = +o;
    card.querySelectorAll('.quiz-opt').forEach(x => x.classList.toggle('selected', x === b));
    run.querySelector('#eb-meta').textContent = `${picks.filter(p => p !== undefined).length} / ${quiz.length} câu đã chọn đáp án`;
  }
});
tab.append(run);
window.addEventListener('load', list);
})();
