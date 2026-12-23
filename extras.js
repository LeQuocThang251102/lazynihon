/* LazyNihon – công cụ học thêm: tra nhanh, từ hay sai, nghe chính tả, thống kê. Nạp SAU plus.js */
(() => {
const h = s => escapeHtml(s);
const front = x => x.jp || x.char || x.pattern;
const reading = x => x.reading || [x.on, x.kun].filter(Boolean).join(' / ') || x.structure || '';
const all = () => [...new Map([...dataset.vocab, ...dataset.kanji, ...dataset.grammar, ...(window.LN_HIGH || [])]
  .map(x => [x.id + '|' + front(x), x])).values()];
const fold = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC')
  .replace(/đ/g, 'd').replace(/ou/g, 'o').replace(/uu/g, 'u');
const kana = s => String(s || '').replace(/[\s。、～~・()（）]/g, '').replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96));

document.body.insertAdjacentHTML('beforeend', `<button id="lx-fab" type="button" title="Ctrl + K">Công cụ</button><dialog id="lx"></dialog>`);
document.head.insertAdjacentHTML('beforeend', `<style>
#lx-fab{position:fixed;left:16px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:900;padding:10px 16px;border-radius:999px;border:1px solid #8886;background:#2f4a7c;color:#fff;cursor:pointer}
#lx{width:min(560px,94vw);max-height:85vh;border:1px solid #8886;border-radius:12px;padding:16px}
#lx::backdrop{background:#0008}
#lx button,#lx input{font:inherit;color:inherit;background:transparent;border:1px solid #8888;border-radius:8px;padding:8px 12px;margin:3px}
#lx input{width:100%;box-sizing:border-box}
#lx .row{border-bottom:1px solid #8884;padding:8px 0}
#lx .bar{display:inline-block;height:10px;background:#c93b2b;border-radius:4px}
</style>`);
const dlg = document.getElementById('lx');
let found = [], dict = null, score = [0, 0];
const body = html => { dlg.querySelector('#lx-body').innerHTML = html; };

const rows = list => {
  found = list;
  return list.map((x, i) => `<div class="row"><small>${h(x.level)}</small> <b lang="ja">${h(front(x))}</b> <span lang="ja">${h(reading(x))}</span><br>${h(x.meaning)}<br>
  <button data-say="${i}">Nghe</button><button data-add="${i}">Thêm vào ôn hôm nay</button></div>`).join('');
};
const tabs = {
  search() {
    body('<input id="lx-q" placeholder="Gõ tiếng Nhật, romaji, Hán Việt hoặc nghĩa (mọi cấp)"><div id="lx-res"></div>');
    dlg.querySelector('#lx-q').focus();
  },
  weak() {
    const n = x => appState.items[x.id]?.wrongCount || 0;
    const list = all().filter(x => n(x) > 0).sort((a, b) => n(b) - n(a)).slice(0, 30);
    body(list.length ? '<p>30 mục bạn sai nhiều nhất.</p>' + rows(list) : '<p>Chưa có mục nào bị sai. Hãy ôn vài lượt rồi quay lại.</p>');
  },
  dictation() {
    const pool = dataset.vocab.filter(x => getItemStatus(x.id) !== 'new');
    const src = pool.length >= 10 ? pool : dataset.vocab.filter(x => x.level === 'N5');
    dict = src[Math.floor(Math.random() * src.length)];
    body(`<p>Nghe rồi gõ lại bằng hiragana, bấm Enter. Đúng ${score[0]}/${score[1]}.</p>
    <button data-act="replay">Nghe lại</button><input id="lx-d" lang="ja" autocomplete="off"><div id="lx-ans"></div>`);
    speakJP(dict.reading || dict.jp);
    dlg.querySelector('#lx-d').focus();
  },
  stats() {
    const days = [...Array(14)].map((_, i) => new Date(Date.now() - (13 - i) * 864e5).toLocaleDateString('sv'));
    const count = d => appState.days?.[d] || 0, max = Math.max(1, ...days.map(count));
    const levels = ['N5', 'N4', 'N3', 'N2', 'N1'].map(l => {
      const list = all().filter(x => x.level === l), done = list.filter(x => getItemStatus(x.id) === 'mastered').length;
      return `<div>${l}: ${done}/${list.length} đã thuộc <progress value="${done}" max="${list.length || 1}"></progress></div>`;
    }).join('');
    body(`<h3>Lượt ôn 14 ngày qua</h3>${days.map(d => `<div><small>${d.slice(8)}/${d.slice(5, 7)}</small> <span class="bar" style="width:${count(d) / max * 60}%"></span> ${count(d)}</div>`).join('')}<h3>Tiến độ theo cấp</h3>${levels}`);
  }
};
function open(tab = 'search') {
  const c = getComputedStyle(document.body);
  Object.assign(dlg.style, { background: c.backgroundColor, color: c.color });
  dlg.innerHTML = `<div>${[['search', 'Tra nhanh'], ['weak', 'Hay sai'], ['dictation', 'Chính tả'], ['stats', 'Thống kê']]
    .map(([k, l]) => `<button data-tab-x="${k}">${l}</button>`).join('')}<button data-act="close">Đóng</button></div><div id="lx-body"></div>`;
  if (!dlg.open) dlg.showModal();
  tabs[tab]();
}
document.getElementById('lx-fab').onclick = () => open();
dlg.addEventListener('input', e => {
  if (e.target.id !== 'lx-q') return;
  const q = fold(e.target.value.trim());
  dlg.querySelector('#lx-res').innerHTML = q ? rows(all().filter(x => fold([front(x), reading(x), x.romaji, x.hanViet, x.meaning].join(' ')).includes(q)).slice(0, 30)) || '<p>Không tìm thấy. Thử từ khóa ngắn hơn.</p>' : '';
});
dlg.addEventListener('click', async e => {
  const b = e.target.closest('button');
  if (!b) return;
  const { tabX, say, add, act } = b.dataset;
  if (tabX) tabs[tabX]();
  if (act === 'close') dlg.close();
  if (act === 'replay') speakJP(dict.reading || dict.jp);
  if (act === 'next') tabs.dictation();
  if (say) speakJP(found[say].reading || front(found[say]));
  if (add) {
    const x = found[add];
    (appState.srs ||= {})[x.id.replace(/^s_/, '') + '|' + front(x)] = { iv: 0, due: Date.now(), at: Date.now() };
    await saveState();
    b.textContent = 'Đã thêm'; b.disabled = true;
  }
});
window.addEventListener('keydown', async e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open(); return; }
  if (!dlg.open) return;
  if (e.key !== 'Escape' && e.key !== 'Tab') e.stopPropagation();
  const input = e.target;
  if (e.key !== 'Enter' || e.isComposing || input.id !== 'lx-d' || input.readOnly || !input.value.trim()) return;
  e.preventDefault(); // không để Enter bấm luôn nút "Câu tiếp"
  input.readOnly = true;
  const x = dict, ok = [x.reading, x.jp].some(v => v && kana(v) === kana(input.value));
  score[1]++; if (ok) score[0]++;
  dlg.querySelector('#lx-ans').innerHTML = `<p><b>${ok ? 'Đúng' : 'Chưa đúng'}</b><br><span lang="ja">${h(x.jp)} (${h(x.reading)})</span><br>${h(x.meaning)}</p><button data-act="next">Câu tiếp</button>`;
  dlg.querySelector('[data-act=next]').focus();
  if (!ok) await setItemStatus(x.id, 'learning', 1);
}, true);
})();
