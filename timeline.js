// timeline.js: play-by-play list. Adds events, builds rows, applies the filter.

function ev(type,t,text){
  const e={m:S.m,type,t,text};S.ev.push(e);
  if(show(e)){const li=mk(e);li.classList.add('n');$('tl').prepend(li)}
}
const show=e=>filter==='all'||GROUP[e.type]===filter;
function mk(e){
  const li=document.createElement('li');
  if(e.type==='goal')li.className='goal';
  if(e.t>=0)li.style.borderLeftColor=e.t?'var(--b)':'var(--a)';
  li.innerHTML=`<span class="t">${e.m}’</span><span><em class="pl ${e.type}">${ICON[e.type]}</em></span><span>${e.text}</span>`;
  return li;
}
function renderTl(){
  const tl=$('tl');tl.innerHTML='';
  const list=S.ev.filter(show).reverse();
  if(!list.length){tl.innerHTML='<li class="empty" style="display:block">Nothing here yet. Events show up as the match goes on.</li>';return}
  list.forEach(e=>tl.appendChild(mk(e)));
}