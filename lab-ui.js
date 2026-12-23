/* LazyNihon – giao diện Luyện Kanji và Luyện câu. Nạp SAU study-lab.js */
(() => {
const LABS = {
  kl: ['漢', 'Luyện Kanji', '#c93b2b', { on: '音', parts: '部', write: '筆', cloze: '埋', twins: '似', family: '族', memo: '憶' }],
  sl: ['文', 'Luyện câu', '#2f4a7c', { order: '順', particle: '助', pairs: '紛', listen: '聴' }]
};
document.head.insertAdjacentHTML('beforeend', `<style>
dialog:is(#kl,#sl).lab{width:min(940px,96vw);height:min(660px,94dvh);max-width:none;max-height:none;margin:auto;padding:0;border:0;border-radius:18px;overflow:hidden;box-shadow:0 24px 70px #0007;text-align:center}
dialog:is(#kl,#sl).lab[open]{display:grid;grid-template:auto minmax(0,1fr)/220px minmax(0,1fr)}
dialog:is(#kl,#sl).lab::backdrop{background:#101828b0;backdrop-filter:blur(4px)}
dialog:is(#kl,#sl).lab .lab-top{grid-column:1/-1;display:flex;gap:10px;align-items:center;padding:10px 16px;background:var(--a);color:#fff}
dialog:is(#kl,#sl).lab .lab-top::before{content:attr(data-title);margin-right:auto;font-size:19px;font-weight:700}
dialog:is(#kl,#sl).lab .lab-top select,dialog:is(#kl,#sl).lab .lab-top button{color:#fff;border-color:#fff8;margin:0}
dialog:is(#kl,#sl).lab .lab-nav{display:flex;flex-direction:column;gap:4px;padding:12px;overflow:auto;border-right:1px solid #8883;background:color-mix(in srgb,var(--a) 7%,transparent)}
dialog:is(#kl,#sl).lab .lab-nav button{display:flex;align-items:center;gap:10px;margin:0;border:0;text-align:left;border-radius:10px;flex:none}
dialog:is(#kl,#sl).lab .lab-nav button::before{content:attr(data-ico);display:grid;place-items:center;width:32px;height:32px;border-radius:8px;font-size:18px;background:color-mix(in srgb,var(--a) 16%,transparent)}
dialog:is(#kl,#sl).lab .lab-nav button:hover{background:color-mix(in srgb,var(--a) 13%,transparent)}
dialog:is(#kl,#sl).lab .lab-nav [aria-pressed=true]{background:var(--a);color:#fff}
dialog:is(#kl,#sl).lab .lab-nav [aria-pressed=true]::before{background:#fff;color:var(--a)}
dialog:is(#kl,#sl).lab .lab-stage{padding:20px;overflow:auto}
dialog:is(#kl,#sl).lab button:focus-visible{outline:3px solid var(--a);outline-offset:2px}
dialog:is(#kl,#sl).lab .lab-stage button{border-radius:12px;border:1.5px solid color-mix(in srgb,currentColor 22%,transparent);padding:10px 18px}
dialog:is(#kl,#sl).lab .lab-stage button:hover:not(:disabled){border-color:var(--a);background:color-mix(in srgb,var(--a) 8%,transparent)}
dialog:is(#kl,#sl).lab .lab-stage button:disabled{opacity:.35}
dialog:is(#kl,#sl).lab .lab-stage :is(.kl-opts,div:has(>[data-pick])){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;max-width:460px;margin:14px auto}
dialog:is(#kl,#sl).lab [data-pick]{margin:0!important;min-height:62px;font-size:22px!important;box-shadow:0 3px 0 color-mix(in srgb,currentColor 14%,transparent)}
dialog:is(#kl,#sl).lab .lab-stage .ok{background:#2e9e5b!important;border-color:#2e9e5b!important;color:#fff!important;outline:0}
dialog:is(#kl,#sl).lab .lab-stage .no{background:#c93b2b!important;border-color:#c93b2b!important;color:#fff!important;outline:0}
/* Ô chữ kiểu giấy tập viết: khung vuông, hai đường tâm nét đứt */
dialog:is(#kl,#sl).lab .kl-big,dialog:is(#kl,#sl).lab .kl-pad{border:2px solid var(--a);border-radius:6px;background:
  repeating-linear-gradient(0deg,#8886 0 6px,transparent 6px 12px) center/1px 100% no-repeat,
  repeating-linear-gradient(90deg,#8886 0 6px,transparent 6px 12px) center/100% 1px no-repeat}
dialog:is(#kl,#sl).lab .kl-big{width:fit-content;min-width:150px;margin:4px auto 12px;padding:0 18px;font-size:96px;line-height:150px;font-family:"Yu Mincho","Hiragino Mincho ProN",serif}
dialog:is(#kl,#sl).lab #kl-made{font-size:54px}
dialog:is(#kl,#sl).lab .sl-q{margin:0 auto 12px;max-width:600px;padding:26px 20px;font-size:26px;border-radius:14px;border-top:4px solid var(--a);background:color-mix(in srgb,var(--a) 7%,transparent);font-family:"Yu Mincho","Hiragino Mincho ProN",serif}
dialog:is(#kl,#sl).lab #sl-now:empty{display:none}
dialog:is(#kl,#sl).lab .sl-slot{color:var(--a)}
dialog:is(#kl,#sl).lab :is(#kl-fb,#sl-fb):has(b){max-width:460px;margin:12px auto;padding:4px 16px;border-radius:12px;border:1.5px dashed var(--a)}
dialog:is(#kl,#sl).lab .kl-row{max-width:460px;margin:8px auto;padding:12px;border:0;border-left:4px solid var(--a);text-align:left;background:color-mix(in srgb,var(--a) 7%,transparent)}
dialog:is(#kl,#sl).lab [data-act=next],dialog:is(#kl,#sl).lab [data-act=play]{background:var(--a);color:#fff;border-color:var(--a)!important;min-width:180px}
@media(max-width:680px){
  dialog:is(#kl,#sl).lab{width:100vw;height:100dvh;border-radius:0}
  dialog:is(#kl,#sl).lab[open]{grid-template:auto auto minmax(0,1fr)/minmax(0,1fr)}
  dialog:is(#kl,#sl).lab .lab-nav{flex-direction:row;border-right:0;border-bottom:1px solid #8883}
  dialog:is(#kl,#sl).lab .lab-nav button{flex-direction:column;gap:3px;font-size:12px!important;white-space:nowrap}
  dialog:is(#kl,#sl).lab .lab-stage{padding:14px}
}
</style>`);
for (const [id, [mark, title, color, icons]] of Object.entries(LABS)) {
  const dlg = document.getElementById(id);
  if (!dlg) continue;
  dlg.classList.add('lab');
  dlg.style.setProperty('--a', color);
  /* Mỗi lần bài được vẽ lại, chia thành: thanh trên, menu, khung bài */
  new MutationObserver(() => {
    if (dlg.querySelector(':scope > .lab-stage')) return;
    const [top, nav, ...rest] = dlg.children;
    if (!nav) return;
    top.className = 'lab-top'; top.dataset.title = `${mark}  ${title}`;
    nav.className = 'lab-nav';
    nav.querySelectorAll('[data-mode]').forEach(b => b.dataset.ico = icons[b.dataset.mode]);
    const stage = Object.assign(document.createElement('div'), { className: 'lab-stage' });
    stage.append(...rest);
    dlg.append(stage);
    nav.querySelector('[aria-pressed=true]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }).observe(dlg, { childList: true });
}
})();
