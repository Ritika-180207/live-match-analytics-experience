// main.js: button clicks, window resize, and starting the first match.
// Loaded last.

document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.id==='pp'&&!S.done){run=!run;loop();paint()}
  else if(b.id==='rs'){init()}
  else if(b.dataset.s){speed=+b.dataset.s;loop();paint()}
  else if(b.dataset.f){filter=b.dataset.f;renderTl();paint()}
});
addEventListener('resize',chart);
renderSquads();
$('scoreMinute').addEventListener('input', renderScoreAtMinute);
init();