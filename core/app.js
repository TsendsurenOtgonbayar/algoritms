"use strict";
const $=id=>document.getElementById(id);
const esc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const paths={
 book:'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 chart:'M3.5 3v17h17M7 15l4-5 3 2 6-7',
 down:'M6 9l6 6 6-6',search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 close:'M6 6l12 12M6 18 18 6',moon:'M20.9 13.9a9.2 9.2 0 0 1-10.8-10.8A9.15 9.15 0 1 0 20.9 13.9Z',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m-14 0 1.5-1.5m11-11L19 5"/>',
 sort:'M4 5h16M4 10h12M4 15h8M4 20h4',columns:'<rect x="3" y="10" width="4" height="11" rx="1"/><rect x="10" y="3" width="4" height="18" rx="1"/><rect x="17" y="7" width="4" height="14" rx="1"/>',
 array:'M7 4H4v16h3M17 4h3v16h-3M9 12h.2M15 12h.2',layers:'M12 3l10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
 code:'M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
 copy:'<rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M5 15H4a1.5 1.5 0 0 1-1.5-1.5V4A1.5 1.5 0 0 1 4 2.5h9.5A1.5 1.5 0 0 1 15 4v1"/>',
 shuffle:'M3 5h2c6 0 8 14 14 14h2m-3-3 3 3-3 3M3 19h2c2.4 0 4-2.2 5-4M14 9c1.2-2 2.5-4 5-4h2m-3-3 3 3-3 3',
 expand:'M8 4H4v4M16 4h4v4M4 16v4h4m8 0h4v-4',shrink:'M4 8h4V4m12 4h-4V4M8 20v-4H4m12 4v-4h4',
 bulb:'M9 18h6M10.5 21h3M9 15.5C8 13 5.7 12.3 5.7 8.8a6.3 6.3 0 1 1 12.6 0c0 3.5-2.3 4.2-3.3 6.7z',
 reset:'M3.5 10a8.7 8.7 0 1 1 1.4 7M3.5 4v6h6',
 play:'<path fill="currentColor" d="M6 4.8a1 1 0 0 1 1.5-.9l12 7.2a1 1 0 0 1 0 1.8l-12 7.2a1 1 0 0 1-1.5-.9z"/>',
 pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>',
 prev:'<path d="M5 5v14"/><path fill="currentColor" d="M18.5 5.5v13L9 12z"/>',next:'<path d="M19 5v14"/><path fill="currentColor" d="M5.5 5.5v13L15 12z"/>',
 compare:'M9 4H5v16h4M15 4h4v16h-4M9 10h6m-6 4h6',
 swap:'M3 8h17l-4-4M21 16H4l4 4',
 check:'M4 12l5 5L20 6',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
 memory:'<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.4 9a2.6 2.6 0 0 1 5.2 0c0 2-2.6 2.2-2.6 4.4M12 17h.01"/>'
};
const icon=name=>`<svg class="icon" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.85">${paths[name].startsWith('<')?paths[name]:`<path d="${paths[name]}"/>`}</svg>`;
const algs = Algo.list();
const groups = [...new Set(algs.map(a => a.category))];
const categoryIcons = new Map([
  ['Эрэмбэлэлт', 'sort'], ['Хайлт', 'search'], ['Массив', 'array'], ['Өгөгдлийн бүтэц', 'layers']
]);
const categoryIcon = a => icon(categoryIcons.get(a.category) || 'book');
document.querySelectorAll('[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i));
function btn(id,label,img,extra=''){return `<button class="ico ${extra}" id="${id}" aria-label="${label}" title="${label}">${icon(img)}</button>`}
const main=$('main'),library=$('library');
let current = null, frames = [], position = 0, runTimer = null;
let input = [], speed = 1, focusBack = null, group = '', wide = false;
function interval(){return 820/speed}
function themeButton(){
 const isDark=document.documentElement.dataset.theme==='dark';
 $('theme').innerHTML=icon(isDark?'sun':'moon');
 $('theme').title=isDark?'Цайвар горим':'Бараан горим'
}
$('theme').onclick=()=>{
 const value=document.documentElement.dataset.theme==='dark'?'light':'dark';
 document.documentElement.dataset.theme=value;themeButton();
 try{localStorage.setItem('algo-theme',value)}catch(err){}
};
themeButton();

// Цэс болон хайлт нь бүртгэгдсэн сэдвүүдээс автоматаар үүснэ.
function topicLink(a, inPanel = false) {
  const style = inPanel ? 'panel' : a === current ? 'selected' : '';
  return `<a href="#${a.id}" class="result ${style}">
    <span>${categoryIcon(a)}</span><div><b>${esc(a.name)}</b><small>${esc(a.title)}</small></div>
  </a>`;
}

function filterList() {
  const q = $('search').value.toLowerCase().trim();
  const items = algs.filter(a => {
    const text = [a.id, a.name, a.title, a.category, a.summary, a.problem, a.idea, a.explanation];
    return (!group || a.category === group) && text.join(' ').toLowerCase().includes(q);
  });
  const theoryLink = !group && 'төвөгшил big o omega theta онол'.includes(q)
    ? `<a class="result" href="#theory"><span>${icon('chart')}</span>
         <div><b>Төвөгшил</b><small>Big O, Ω, Θ</small></div></a>` : '';
  $('results').innerHTML = items.map(a => topicLink(a)).join('') + theoryLink
    || '<p>Тохирох сэдэв олдсонгүй. Өөр үгээр хайгаарай.</p>';
  $('results').scrollTop = 0;
}

function filters() {
  $('filters').innerHTML = ['', ...groups].map(g =>
    `<button data-group="${esc(g)}" aria-pressed="${g === group}">${esc(g || 'Бүгд')}</button>`
  ).join('');
  filterList();
}

function openLib(g='',typing=false){
 stop();focusBack=document.activeElement;group=g;
 $('search').value='';library.hidden=false;document.body.classList.add('locked');filters();
 $(typing?'search':'close').focus()
}
function closeLib(){
 library.hidden=true;document.body.classList.remove('locked');
 if(focusBack&&focusBack.isConnected)focusBack.focus()
}
$('catalog').onclick=$('footNav').onclick=()=>openLib();
$('finder').onclick=()=>openLib('',true);
$('search').oninput=filterList;
$('filters').onclick=e=>{if(e.target.dataset.group!==undefined){group=e.target.dataset.group;filters()}};
$('close').onclick=closeLib;
library.onclick=e=>{if(e.target===library)closeLib();if(e.target.closest('a')){closeLib();if(e.target.closest('a').hash===location.hash)window.scrollTo(0,0)}};
function syntax(s){
 return s.split(/(\b(?:if|else|for|in|to|while|not|true|false|return|and|break|repeat|empty|stop|mod|swap|floor|max|min|push|pop|append|sum|mergeSort|quick|siftDown|enqueue|dequeue|[0-9]+)\b)/g).map((t,i)=>{
   if(i%2===0)return esc(t);
   const tag=/^[0-9]+$|^true$|^false$/.test(t)?'strong':/^(swap|floor|max|min|push|pop|append|sum|mergeSort|quick|siftDown|enqueue|dequeue)$/.test(t)?'em':'mark';
   return `<${tag}>${t}</${tag}>`
 }).join('')
}

function controls(a) {
  const labels = a.labels || ['Сайн', 'Дундаж', 'Муу'];
  const titles = a.labels || ['Хамгийн сайн тохиолдол', 'Дундаж тохиолдлын жишээ', 'Хамгийн муу тохиолдол'];
  return `<div class="actions">
    <div class="switch" role="group" aria-label="${a.labels ? 'Оролтын дараалал' : 'Тохиолдол'}">
      ${labels.map((l,i) => `<button data-mode="${Algo.modes[i]}" title="${esc(titles[i])}">${esc(l)}</button>`).join('')}
    </div>
    ${a.random === false ? '' : btn('shuffle','Шинэ жишээ үүсгэх','shuffle','shuffle')}
  </div>`;
}

function complexity(a) {
  const labels = ['Хамгийн сайн', 'Дундаж', 'Хамгийн муу', a.totalSpace ? 'Санах ой' : 'Нэмэлт санах ой'];
  const costs = a.complexity;
  return `<section class="panel cost">
    <div class="math-head">
      <h2>${icon('chart')}Төвөгшил</h2><a href="#theory">${icon('help')}Big O гэж юу вэ?</a>
    </div>
    <div class="costrow">
      ${[costs.best, costs.average, costs.worst, costs.space].map((value,i) => `
        <div class="costcell">
          <span>${icon(i === 3 ? 'memory' : 'clock')}${labels[i]}</span><b>${esc(value)}</b>
        </div>`).join('')}
    </div>
    <details>
      <summary>${icon('down')}Математик үндэслэл</summary>
      <p>${esc(costs.why)}</p>
      <p>Дундаж хугацаа нь оролтын тархалтаас хамаарна. Энд нэг жишээний алхмуудыг харуулж байна. ${esc(costs.note || '')}</p>
    </details>
  </section>`;
}

function related(a) {
  let links = a.related.map(id => Algo.get(id)).filter(x => x && !x.draft && x !== a);
  if (!links.length) links = algs.filter(x => x !== a && x.category === a.category).slice(0, 3);
  if (!links.length) return '';
  return `<section class="related">
    <div class="related-head"><h2>Холбоотой сэдвүүд</h2><button id="more">Бүгдийг үзэх</button></div>
    <div class="others">${links.map(x => topicLink(x, true)).join('')}</div>
  </section>`;
}

function heading(a) {
  return `<div class="heading">
    <div>
      <div class="title-row">
        <h1>${esc(a.name)}</h1>
        <button id="category" class="pill">${categoryIcon(a)}${esc(a.category)}</button>
        <button id="explain" aria-controls="explanation" aria-expanded="false">
          ${icon('book')}Тайлбар${icon('down')}
        </button>
        ${a.draft ? '<span class="draft">Ноорог</span>' : ''}
      </div>
      <p>${esc(a.summary)}</p>
    </div>
    ${controls(a)}
  </div>
  <section class="panel explanation" id="explanation" hidden aria-label="Алгоритмын тайлбар">
    <div><h2>Бодлого</h2><p>${esc(a.problem)}</p></div>
    <div><h2>Шийдэх санаа</h2><p>${esc(a.idea)}</p>
      ${a.explanation ? `<p>${esc(a.explanation)}</p>` : ''}
    </div>
  </section>`;
}

// Дүрслэл болон тоглуулагчийн нийтлэг хэсэг.
function build(a) {
  const isSort = a.view === 'bars';
  const resultLabel = a.resultLabel || (isSort ? 'Эрэмбэлэгдсэн' : '');
  main.innerHTML = `${heading(a)}
  <div class="work" id="work"><section class="stage panel">
  <div class="barhead"><h2>${icon('columns')}Дүрслэл</h2>
  <div class="legend">
    <span><b class="current"></b>Идэвхтэй</span>
    ${resultLabel ? `<span><b class="fixed"></b>${esc(resultLabel)}</span>` : ''}
  </div>
  ${btn('expand','Дүрслэлийг томруулах','expand')}</div>
 <div id="target" hidden></div><div class="draw" id="draw"></div>
 <div hidden id="aux"></div><div class="callout">${icon('bulb')}<div id="message" aria-live="polite"></div></div>
 <div class="linepeek" id="peek"></div><div class="scrub"><span id="counter"></span><input type="range" id="range" aria-label="Алхам сонгох" min="0" value="0"></div>
 <div class="transport"><button class="ico" id="reset" title="Эхний алхам" aria-label="Эхний алхам">${icon('reset')}<span>Эхнээс</span></button><div class="cluster">${btn('prev','Өмнөх алхам (←)','prev')}<button id="play"></button>${btn('next','Дараагийн алхам (→)','next')}</div>
 <label class="speed"><select id="speed" aria-label="Тоглуулах хурд">${[.5,1,1.5,2,3].map(s=>`<option value="${s}">${s}×</option>`).join('')}</select>${icon('down')}</label></div></section>
 <section class="analysis panel"><div class="chead"><h2>${icon('code')}Псевдокод</h2><button class="ico" id="copy" aria-label="Псевдокод хуулах" title="Псевдокод хуулах">${icon('copy')}</button></div>
 <div class="lines" id="lines">${a.code.map((s,i)=>`<div class="codeline"><span class="lineNum">${i+1}</span><code>${syntax(s)}</code></div>`).join('')}</div>
 <div class="values"><h3>Хувьсагчид</h3><div id="vars"></div></div>
 <div class="stats" id="stats"></div></section></div>
 ${complexity(a)}${related(a)}`;

  $('explain').onclick = () => {
    const panel = $('explanation');
    panel.hidden = !panel.hidden;
    $('explain').setAttribute('aria-expanded', String(!panel.hidden));
    if (!panel.hidden) stop();
  };
  $('category').onclick = () => openLib(groups.includes(a.category) ? a.category : '');
  if ($('more')) $('more').onclick = () => openLib();
  document.querySelector('.switch').onclick = e => {
    if (e.target.dataset.mode) loadMode(e.target.dataset.mode);
  };
  if ($('shuffle')) $('shuffle').onclick = () => loadMode('custom');
  $('expand').onclick = () => expand(!wide);
  $('speed').value = speed;
  $('speed').onchange = e => {
    speed = Number(e.target.value);
    if (runTimer) { stop(); toggle(); }
  };
  $('range').oninput = e => gotoStep(+e.target.value);
  $('reset').onclick = () => gotoStep(0);
  $('prev').onclick = () => gotoStep(position - 1);
  $('next').onclick = () => gotoStep(position + 1);
  $('play').onclick = toggle;
  $('copy').onclick = () => copyCode(a);
  loadMode('average', !location.hash);
}
function expand(on){
 document.querySelector('header').inert=on;
 document.querySelector('footer').inert=on;
 document.querySelectorAll('.heading,.cost,.related,.explanation').forEach(el=>el.inert=on);
 wide=on; $('work').classList.toggle('expanded',wide);document.body.classList.toggle('viewing',wide);
 $('expand').innerHTML=icon(wide?'shrink':'expand');
 $('expand').title=wide?'Хэвийн хэмжээ':'Дүрслэлийг томруулах';
 $('expand').setAttribute('aria-label',$('expand').title);
 $('expand').setAttribute('aria-pressed',wide);
 diagram(frames[position],false)
}
async function copyCode(a){
 const b=$('copy'),value=a.code.join('\n');
 let label='Хууллаа';
 try{await navigator.clipboard.writeText(value)}catch(err){
   let tmp=document.createElement('textarea');tmp.value=value;tmp.style.position='fixed';document.body.appendChild(tmp);tmp.select();let ok=false;
   try{ok=document.execCommand('copy')}catch(e){}tmp.remove();
   if(!ok){let range=document.createRange();range.selectNodeContents($('lines'));window.getSelection().removeAllRanges();window.getSelection().addRange(range);label='Текстийг сонголоо'}
 }
 b.innerHTML=icon('check')+'<span>'+label+'</span>';setTimeout(()=>b.innerHTML=icon('copy'),1500)
}

function loadMode(mode, preview = false) {
  stop();
  try {
    const example = Algo.sample(current, mode, input);
    input = example.values;
    frames = Algo.trace(current, example);
    document.querySelectorAll('[data-mode]').forEach(b =>
      b.setAttribute('aria-pressed', b.dataset.mode === mode));
    $('range').max = frames.length - 1;
    $('range').disabled = $('play').disabled = frames.length === 1;
    $('target').hidden = example.target === undefined;
    $('target').textContent = (current.targetLabel || 'Хайх утга') + ' · ' + example.target;
    const first = preview ? frames.findIndex(frame => frame.preview) : 0;
    render(Math.max(0, first), false);
  } catch (error) {
    frames = [];
    console.error(error);
    main.innerHTML = `<section class="panel lesson error" role="alert">
      <h2>${esc(current.name)} · Жишээг тоглуулах боломжгүй</h2>
      <p>${esc(error.message)}</p><a href="#">Нүүр рүү буцах</a></section>`;
  }
}

function displayMsg(f) {
  return esc(f.message).replace(/^(-?\d+\s+(?:&gt;|&lt;|=)\s+-?\d+|\d+ \+ \d+ = \d+)/,'<b>$1</b>');
}

function renderStats(a, f) {
  const stats = [];
  if (frames[frames.length - 1].comparisons > 0) {
    stats.push(['compare', a.compareLabel || 'Харьцуулалт', f.comparisons]);
  }
  if (a.view === 'bars' || a.writeLabel) stats.push(['swap', a.writeLabel || 'Солилт', f.writes]);
  if (a.showSize) stats.push(['layers', 'Хэмжээ', f.values.length]);
  if (stats.length < 2) stats.push(['array', 'Оролтын хэмжээ', input.length]);
  $('stats').innerHTML = stats.map(([ic, k, v]) => `
    <div class="stat"><label>${icon(ic)}${esc(k)}</label><strong>${esc(v)}</strong></div>`).join('');
}

function render(p, motion = true) {
  const old = position;
  position = Math.max(0, Math.min(frames.length - 1, p));
  const f = frames[position];
  diagram(f, motion && Math.abs(old - position) === 1);

  $('message').innerHTML = displayMsg(f);
  $('peek').innerHTML = f.line === null ? '<b>✓</b> Дууслаа'
    : `<b>${f.line}</b><code>${syntax(current.code[f.line - 1].trim())}</code>`;
  $('aux').hidden = !(f.view === 'bars' && f.aux);
  $('aux').textContent = f.aux;
  const caption = f.view !== 'bars' ? 'Идэвхтэй'
    : f.kind === 'swap' ? 'Байр сольсон'
    : ['compare', 'compareSwap', 'pair'].includes(f.kind) ? 'Харьцуулж буй' : 'Идэвхтэй';
  document.querySelector('.legend span').lastChild.textContent = caption;

  $('counter').innerHTML = `Алхам <b>${position + 1}</b> / ${frames.length}`;
  $('range').value = position;
  const progress = frames.length === 1 ? 100 : 100 * position / (frames.length - 1);
  $('range').style.setProperty('--at', progress + '%');
  $('prev').disabled = position === 0;
  $('next').disabled = position === frames.length - 1;
  $('lines').querySelectorAll('.codeline').forEach((node, i) => {
    const active = i + 1 === f.line;
    node.classList.toggle('live', active);
    if (active) node.setAttribute('aria-current', 'step');
    else node.removeAttribute('aria-current');
  });
  $('vars').innerHTML = Object.entries(f.vars).map(([k, v]) =>
    `<span>${esc(k)} = <b>${esc(v)}</b></span>`).join('');
  renderStats(current, f);
  playLabel();
}
function playLabel(){
 if(!$('play'))return;
 $('play').innerHTML=runTimer?icon('pause')+'Зогсоох':position===frames.length-1?icon('reset')+'Дахин үзэх':icon('play')+'Тоглуулах';
 $('message').setAttribute('aria-live',runTimer?'off':'polite')
}
function stop(){clearInterval(runTimer);runTimer=null;playLabel()}
function gotoStep(p){stop();render(p)}
function toggle(){
 if(frames.length<2)return;
 if(runTimer){stop();return}
 if(position===frames.length-1)render(0,false);
 const tick=()=>{render(position+1);if(position===frames.length-1)stop()};
 runTimer=setInterval(tick,interval());tick()
}


function theory(){
 main.innerHTML=`<div class="heading"><div><h1>Алгоритмын төвөгшил</h1>
 <p>Оролтын хэмжээ n өсөхөд алгоритмын хийх ажил, ашиглах санах ой хэрхэн өөрчлөгдөхийг судалъя.</p></div></div>
 <div class="work"><section class="panel lesson"><h2>${icon('chart')}Өсөлтийн харьцуулалт</h2>
 <label for="n">Оролтын хэмжээ &nbsp; <b id="nval"></b></label><input id="n" type="range" min="2" max="64" value="16"><div id="growth"></div>
 <p>Баганын уртыг логарифмын масштабаар харуулав. Тоонуудыг томьёогоор бодож, бүхлээр тоймлосон.</p></section>
 <section class="panel lesson"><h2>${icon("help")}Тэмдэглэгээ</h2>
 <p><b>O</b> нь өсөлтийн дээд хязгаар, <b>Ω</b> нь доод хязгаар, <b>Θ</b> нь дээрээс болон доороос ижил эрэмбээр хязгаарлагдсан өсөлтийг илэрхийлнэ.</p>
 <p><b>Тохиолдол</b> нь ижил хэмжээтэй оролтуудаас хамаарна. Өгөгдөл доторх тоог эхнээс нь хайхад эхний тоо таарвал ганц удаа шалгана. Огт байхгүй бол бүгдийг шалгана.</p>
 <p><b>Нэмэлт санах ой</b> нь өгөгдлөөс гадна ажиллагааны явцад хэрэг болох зай юм.</p><a href="#linear">Шугаман хайлтаар үзэх</a></section></div>`;
 function draw(){
   const n=Number($('n').value);$('nval').textContent='n = '+n;$('n').style.setProperty('--at',(n-2)/62*100+'%');
   $('growth').innerHTML=[['1',1],['log₂ n',Math.log2(n)],['n',n],['n log₂ n',n*Math.log2(n)],['n²',n*n]].map(([k,x])=>`<div class="flex"><span>${k}</span><b>${Math.round(x)}</b></div><div class="track"><div style="width:${Math.log2(x+1)/Math.log2(n*n+1)*100}%"></div></div>`).join('')
 }
 $('n').oninput=draw;draw()
}

function route() {
  stop();
  if (wide) expand(false);
  if (!library.hidden) closeLib();
  const id = location.hash.slice(1);
  const isTheory = id === 'theory';
  current = isTheory ? null : Algo.get(id) || algs[0];
  frames = [];
  $('theory').classList.toggle('chosen', isTheory);
  document.title = (current ? current.name + ' · ' + current.title : 'Төвөгшил') + ' — Алго';
  if (current) build(current);
  else theory();
  window.scrollTo(0, 0);
}
window.addEventListener('keydown',e=>{
 if(!library.hidden){
   if(e.key==='Escape')closeLib();
   if(e.key==='Enter'&&e.target===$('search')){const first=$('results').querySelector('a');if(first)first.click()}
   if(e.key==='Tab'){const els=library.querySelectorAll('button,input,a'),start=els[0],end=els[els.length-1];if(e.shiftKey&&e.target===start){e.preventDefault();end.focus()}else if(!e.shiftKey&&e.target===end){e.preventDefault();start.focus()}}
   return
 }
 if(e.key==='Escape'&&wide){expand(false);return}
 if(e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input,select,textarea'))return;
 if(e.key==='/'&&!wide){e.preventDefault();openLib('',true)}
 if(!current || !frames.length)return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();gotoStep(position+(e.key==='ArrowLeft'?-1:1))}
 if(e.code==='Space'&&!e.target.closest('button,summary,a')){e.preventDefault();toggle()}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
window.addEventListener('hashchange',route);
let lastWidth=0;
window.addEventListener('resize',()=>{if(current&&frames.length&&lastWidth!==window.innerWidth){lastWidth=window.innerWidth;diagram(frames[position],false)}});
route()
