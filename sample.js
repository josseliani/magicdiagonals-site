const ru=document.documentElement.lang==='ru';
document.querySelectorAll('.ring').forEach(el=>el.remove());
// Keep the settings demonstration clean: no artificial highlight boxes.
document.querySelectorAll('.media video').forEach(v=>{
  if(v.getAttribute('aria-label')==='RCC Pro'){
    v.poster='assets/rcc-loop-v2.jpg';
    const source=v.querySelector('source');
    if(source){source.src='assets/rcc-loop-v2.mp4';v.load();}
  }
});
const T0=ru?[
  'Каждый пресет показывает свою историю прямо на графике: сделки, Win Rate, Profit Factor и Net R — и как сработал бы каждый стиль управления сделкой: Classic, Quick, Balanced, Runner, Trail.',
  'Выберите пресет под свой рынок и торгуйте. ★ — в плюсе каждый или почти каждый год с 2019, ● — 7 лет из 8, ◆ — адаптивные, перепроверяются каждый месяц, ○ Active — для любого инструмента. Часы и настройки уже внутри.',
  'Когда появляется сигнал, план сделки показывает вход, стоп и тейк — и лот под ваш риск.',
  'RCC Screener идёт вместе с RCC Pro: все рабочие пресеты на одном экране, их открытые сделки прямо сейчас и результаты за этот месяц, прошлый и 3 месяца.'
]:[
  'Every preset shows its history right on your chart: trades, Win Rate, Profit Factor and Net R — plus how each trade-management style would have done: Classic, Quick, Balanced, Runner, Trail.',
  'Pick a preset for your market and trade. ★ profitable every or almost every year since 2019, ● 7 of 8 years, ◆ adaptive presets re-checked every month, ○ Active works on any instrument. Hours and settings are already inside.',
  'When a signal appears, the Trade Plan shows entry, stop and take profit — and the lot size for your risk.',
  'RCC Screener comes with RCC Pro: all working presets on one screen, their open trades right now and results for this month, last month and 3 months.'
];
const texts=T0, imgs=['stats',null,'plan','screener'];
const PRESETS=[['','Custom'],['○','Active · base (any instrument)'],['◆','Gold 5m · adaptive Dec'],['★','Gold 5m · 16-19 Balanced'],['◆','DAX 5m · adaptive Dec'],['◆','NASDAQ 15m · adaptive Dec'],['◆','BTC 15m · adaptive Dec'],['◆','USDJPY 5m · adaptive Dec'],['◆','EURUSD 30m · adaptive Dec'],['◆','ETH 15m · adaptive Dec'],['★','CADJPY 4h'],['★','EURJPY 4h'],['●','EURUSD 15m · 03:00-10:30'],['●','EURAUD 30m · All day Balanced']];
const focus=document.querySelector('.focus'),copy=document.querySelector('#step-copy');
let plist=null;
if(focus){plist=document.createElement('div');plist.className='preset-list';plist.hidden=true;
  plist.innerHTML='<div class="pl-head">RCC Pro · Preset</div>'+PRESETS.map(([m,n])=>'<div class="pl-row'+(n.indexOf('16-19')>-1?' sel':'')+'"><span class="pl-m">'+m+'</span>'+n+'</div>').join('');
  focus.append(plist);}
if(copy)copy.textContent=texts[0];
document.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',()=>{
  const n=Number(b.dataset.step);
  document.querySelectorAll('[data-step]').forEach(x=>x.setAttribute('aria-selected',String(x===b)));
  const img=focus.querySelector('img');
  if(imgs[n]){img.hidden=false;img.src='assets/rcc-tab-'+imgs[n]+'.jpg';plist.hidden=true;}else{img.hidden=true;plist.hidden=false;}
  copy.textContent=texts[n];
}));
imgs.filter(Boolean).forEach(n=>{const im=new Image();im.src='assets/rcc-tab-'+n+'.jpg';});
if(focus)focus.querySelector('img').addEventListener('click',e=>window.open(e.target.src,'_blank'));
const inputs=Object.fromEntries(['balance','risk','entry','stop','contract','step'].map(k=>[k,document.getElementById(k)]));
function calculate(){const v=Object.fromEntries(Object.entries(inputs).map(([k,e])=>[k,Number(e.value)]));const delta=Math.abs(v.entry-v.stop);let valid=Object.values(v).every(Number.isFinite)&&Object.values(inputs).every(e=>e.value.trim()!=='')&&v.balance>0&&v.risk>0&&v.risk<=100&&v.entry>0&&v.stop>0&&v.contract>0&&v.step>0&&delta>0;
const raw=valid?(v.balance*v.risk/100)/(delta*v.contract):0;const lots=valid?Math.floor((raw+1e-10)/v.step)*v.step:0;const digits=Math.min(8,Math.max(2,(String(v.step).split('.')[1]||'').length));document.getElementById('lots').textContent=valid?lots.toFixed(digits):'—';document.getElementById('cash').textContent=valid?'$'+(lots*delta*v.contract).toFixed(2):'—';document.getElementById('calc-note').textContent=!valid?(ru?'Введите положительные значения. Цены входа и стопа должны различаться.':'Enter positive values. Entry and stop must differ.'):(lots===0?(ru?'Рассчитанный объём меньше одного шага лота.':'Calculated size is below one lot step.'):(ru?'Объём округлён вниз до шага лота.':'Position size is rounded down to the lot step.'));}
Object.values(inputs).forEach(e=>e.addEventListener('input',calculate));
const presets={eur:[1.08,1.075,100000,.01],gold:[2700,2690,100,.01],nas:[20000,19950,1,.01]};
document.querySelectorAll('[data-preset]').forEach(b=>b.addEventListener('click',()=>{['entry','stop','contract','step'].forEach((k,i)=>inputs[k].value=presets[b.dataset.preset][i]);document.querySelectorAll('[data-preset]').forEach(x=>x.classList.toggle('active',x===b));calculate()}));calculate();
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;document.querySelectorAll('.media').forEach(m=>{const v=m.querySelector('video'),b=m.querySelector('button');if(reduced){v.autoplay=false;v.pause();b.textContent=ru?'Смотреть':'Play'}b.addEventListener('click',()=>{if(v.paused){v.play().catch(()=>{});b.textContent=ru?'Пауза':'Pause'}else{v.pause();b.textContent=ru?'Смотреть':'Play'}})});
const d=document.querySelector('dialog'),v=d.querySelector('video');document.querySelectorAll('[data-video]').forEach(b=>b.addEventListener('click',()=>{v.src=b.dataset.video;d.showModal();v.play().catch(()=>{})}));d.querySelector('.close').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)d.close()});d.addEventListener('close',()=>{v.pause();v.removeAttribute('src');v.load()});
