'use strict';

const base='https://upd.topservicenn.ru/foxya/';
const el=id=>document.getElementById(id);
const info=document.querySelector('aside');

async function latest(){
  const response=await fetch(base+'update.json',{cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(8000)});
  if(!response.ok) throw Error('HTTP '+response.status);
  const {version,size,sha256,signature}=await response.json();
  if(typeof version!=='string'||!/^\d+\.\d+\.\d+$/.test(version)||!Number.isSafeInteger(size)||size<=0||size>=500000000||typeof sha256!=='string'||!/^[a-f0-9]{64}$/.test(sha256)) throw Error('Invalid manifest');
  const algorithm={name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'};
  const key=await crypto.subtle.importKey('jwk',{kty:'RSA',e:'AQAB',n:'uvxWwKcMRhuL9samWEcQqMOwZs8gorSvPlNZuTa7sHBUnqNMWjw1Q991UZZHz_Vg6JLNqHiI713-82xjKQVafHpWHuLrBH3JtAnLK0_p0byxlJdRK4wXZ8Nxrn5qBN-u8vJ5I_HiQEuHeERf7qcXEgv5vibeVVxRK_FmiuNQ1LMyrXMp4yhdn-V7TUGuTODo9RN-8HiTxP46GTHhU86tRms_j4rmnWnxDbanIR-IdZADRqFMWbtIWdpfIz1rPfflsjeFKbGsSHHhfGOeCTFBqTOhcjp5D1bYsdykbYo8xw2Nol1y-xM6SCsqevGkM6-c_DezYZFoLZMqf2zYQPywimt4iamnWCblsLmxEiQSpmpmToqcoX-1vpHjaCY3GXlwv3FnJ8wShHhVH49hAaITkE6KhLJAppmgeIsdFy6ANaHnVtOz6ReKGOE8xMGacO2G9y6VW_tHnSlE1vEcl0_LVy6LW4c8jUa6RlPFCJbec2cyiuDFH0RAwH5ahGQ_GAY9'},algorithm,false,['verify']);
  const data=new TextEncoder().encode(['foxya-win-x64',version,size,sha256].join('\n'));
  const sig=Uint8Array.from(atob(signature),c=>c.charCodeAt(0));
  if(!await crypto.subtle.verify(algorithm,key,sig,data)) throw Error('Invalid signature');
  const name='FoxyaSetup-'+version+'.exe';
  document.querySelectorAll('[data-dl]').forEach(a=>a.href=base+name);
  el('filename').textContent=name;
  el('version').textContent=version;
  el('command').textContent='Get-FileHash .\\'+name;
  el('hash').textContent=sha256;
  info.textContent='Версия '+version+' · x64 · '+(size/1e6).toFixed(1).replace('.',',')+' МБ';
  el('release-note').hidden=true;
}
function refresh(){
  if(location.protocol==='file:') return;
  latest().catch(()=>{
    const note=el('release-note');
    note.textContent='Сейчас нельзя проверить обновления. Доступна версия из сборки сайта.';
    note.hidden=false;
  });
}
refresh();
addEventListener('pageshow',event=>{if(event.persisted) refresh()});

// The system preference applies unless the visitor has made a personal choice.
const root=document.documentElement;
const player=document.querySelector('.movie'), video=player.querySelector('video');
const motion=el('motion'), reduce=matchMedia('(prefers-reduced-motion: reduce)');
let preference;
try {preference=localStorage.getItem('foxya-still')} catch {}
function setMotion(){
  const still=preference==='1'||(preference!=='0'&&reduce.matches);
  root.toggleAttribute('data-still',still);
  motion.title=still?'Включить анимацию':'Остановить анимацию';
  motion.setAttribute('aria-label',motion.title);
  motion.querySelector('use').setAttribute('href',still?'#play':'#pause');
  motion.hidden=false;
  if(still)video.pause();
}
motion.addEventListener('click',()=>{
  preference=root.hasAttribute('data-still')?'0':'1';
  setMotion();
  try{localStorage.setItem('foxya-still',preference)}catch{}
});
reduce.addEventListener('change',setMotion);
setMotion();
root.classList.add('js');

const menu=el('menu'), nav=el('nav');
const narrow=matchMedia('(max-width:960px)');
function showMenu(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');
}
menu.hidden=false;
menu.addEventListener('click',event=>{
  const open=!nav.classList.contains('open');
  showMenu(open);
  if(open&&!event.detail)nav.querySelector('a').focus();
});
narrow.addEventListener('change',()=>showMenu(false));
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&nav.classList.contains('open')){
    showMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin',event=>{
  if(!event.target.closest('header')) showMenu(false);
});
document.addEventListener('click',event=>{
  if(!menu.contains(event.target))showMenu(false);
});
const navLinks=[...nav.querySelectorAll('a[href^="#"]')];
function highlight(){
  const next=navLinks.filter(a=>el(a.hash.slice(1)).getBoundingClientRect().top<=innerHeight*.38).pop();
  for(const a of navLinks){
    if(next===a) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
}
highlight();
let waiting=false;
addEventListener('scroll',()=>{
  if(waiting)return;
  waiting=true;
  requestAnimationFrame(()=>{highlight();waiting=false});
},{passive:true});
addEventListener('resize',highlight);

// Keep one description open and update the adjacent interactive example.
const choices=[...document.querySelectorAll('.choices details')];
const screens=[...document.querySelectorAll('[data-view]')];
function showExample(next){
  for(const item of choices)if(item!==next)item.open=false;
  next.open=true;
  if(next.id!=='split')video.pause();
  screens.forEach(panel=>panel.hidden=panel.dataset.view!==next.id);
}
choices.forEach(item=>{
  item.querySelector('summary').addEventListener('click',event=>{
    event.preventDefault();
    showExample(item);
  });
  item.addEventListener('toggle',()=>{if(item.open)showExample(item)});
});
function expand(id){
  const detail=el(id);
  if(choices.includes(detail))showExample(detail);
  else if(detail instanceof HTMLDetailsElement)detail.open=true;
}
expand(location.hash.slice(1));
addEventListener('hashchange',()=>expand(location.hash.slice(1)));
for(const link of document.querySelectorAll('a[href^="#"]')){
  link.addEventListener('click',()=>expand(link.hash.slice(1)));
}

const divider=el('divider');
function split(){
  divider.closest('.duo').style.setProperty('--split',divider.value+'%');
  divider.setAttribute('aria-valuetext',divider.value+' %');
}
// The visible grip owns only its narrow touch area, leaving the player clickable.
// Use the native range for assistive technology and keyboard navigation.
const handle=divider.nextElementSibling;
const panes=divider.closest('.duo');
handle.addEventListener('pointerdown',event=>{
  if(!event.isPrimary||event.button!==0)return;
  event.preventDefault();
  divider.focus({preventScroll:true});
  handle.setPointerCapture(event.pointerId);
});
handle.addEventListener('pointermove',event=>{
  if(!handle.hasPointerCapture(event.pointerId))return;
  const box=panes.getBoundingClientRect();
  divider.value=String(Math.round((event.clientX-box.left)*100/box.width));
  split();
});
divider.addEventListener('input',split);
split();

const zoom=document.querySelector('.enlarge'), viewer=el('lightbox');
zoom.addEventListener('click',event=>{
  if(!viewer.showModal||event.metaKey||event.ctrlKey||event.shiftKey)return;
  event.preventDefault();
  viewer.querySelector('img').src=zoom.href;
  viewer.showModal();
});
viewer.querySelector('button').addEventListener('click',()=>viewer.close());
viewer.addEventListener('click',event=>{if(event.target===viewer)viewer.close()});

let clearMessage;
document.querySelectorAll('[data-copy]').forEach(button=>{
  button.addEventListener('click',async()=>{
    const item=el(button.dataset.copy), status=el('copied');
    clearTimeout(clearMessage);
    try{
      await navigator.clipboard.writeText(item.textContent);
      status.textContent=item.id==='hash'?'SHA-256 скопирован':'Команда скопирована';
      clearMessage=setTimeout(()=>status.textContent='',3000);
    }catch{
      const range=document.createRange(),selection=getSelection();
      range.selectNodeContents(item);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent='Текст выделен. Скопируй его вручную.';
    }
  });
});

// Load media only after a deliberate press. Stop it offscreen or on tab change.
function updatePlayback(){
  const active=!video.paused&&!video.ended;
  player.classList.toggle('playing',active);
  player.setAttribute('aria-label',active?'Остановить ролик':'Воспроизвести ролик с лисичкой');
  player.querySelector('use').setAttribute('href',active?'#pause':'#play');
}
player.addEventListener('click',async()=>{
  if(!video.paused){video.pause();return}
  if(!video.hasAttribute('src')||video.error)video.src=video.dataset.src;
  const caption=document.querySelector('.demo-chrome span');
  caption.textContent='Разделение окна';
  try{await video.play()}
  catch(error){
    if(error.name!=='AbortError')caption.textContent='Видео недоступно';
  }
});
video.addEventListener('playing',()=>player.classList.add('ready'));
video.addEventListener('play',updatePlayback);
video.addEventListener('pause',updatePlayback);
video.addEventListener('timeupdate',()=>{
  if(video.duration)player.style.setProperty('--progress',video.currentTime/video.duration*100+'%');
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause()});
if('IntersectionObserver' in window){
  new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)video.pause()}).observe(player);
}

