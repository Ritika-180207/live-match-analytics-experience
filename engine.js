// engine.js: the match engine.
// init() starts a match, loop() runs the timer, step() plays one match minute.

function init(){
  S={m:0,g:[0,0],sh:[0,0],sot:[0,0],co:[0,0],fo:[0,0],yc:[0,0],rc:[0,0],xg:[0,0],p:[50,50],hist:[{m:0,x:[0,0]}],goals:[],ev:[],done:false};
  $('n0').textContent=T[0].n;$('n1').textContent=T[1].n;$('k0').textContent=T[0].n;$('k1').textContent=T[1].n;
  $('stats').innerHTML=ROWS.map(r=>`<div class="row"><div class="l">${r[0]}</div><div class="vals"><span id="${r[1]}0"></span><div class="bar"><i id="${r[1]}a"></i><i id="${r[1]}b"></i></div><span id="${r[1]}1"></span></div></div>`).join('');
  $('tl').innerHTML='';run=true;
  ev('whistle',-1,'Kick-off: '+T[0].n+' vs '+T[1].n);
  paint();loop();
}
function loop(){clearInterval(tm);if(run&&!S.done)tm=setInterval(step,1000/speed)}

function step(){
  if(S.done)return;
  S.m++;
  const x=Math.max(36,Math.min(64,S.p[0]+(Math.random()-.5)*5));
  S.p=[Math.round(x),100-Math.round(x)];
  const t=Math.random()*100<x?0:1,o=1-t,r=Math.random(),k=T[t].atk;
  if(r<.15*k){
    S.sh[t]++;
    const q=+(.03+Math.random()*.27).toFixed(2);
    S.xg[t]+=q;
    if(Math.random()<.45){
      S.sot[t]++;
      if(Math.random()<Math.min(.6,q*1.6+.08)){
        S.g[t]++;S.goals.push({m:S.m,t});
        ev('goal',t,`Goal! ${pick(T[t].pl)} scores for ${T[t].n} (${q} xG)`);
      }else ev('save',t,`${pick(T[t].pl)} tests the keeper, saved`);
    }else if(q>.17)ev('miss',t,`${pick(T[t].pl)} sends a big chance wide`);
  }else if(r<.24){S.co[t]++}
  else if(r<.38){
    S.fo[o]++;
    if(Math.random()<.2){S.yc[o]++;ev('yellow',o,`Yellow card for ${pick(T[o].pl)}`)}
    else if(Math.random()<.012){S.rc[o]++;ev('red',o,`Red card! ${pick(T[o].pl)} is sent off`)}
  }
  S.hist.push({m:S.m,x:[S.xg[0],S.xg[1]]});
  if(S.m===45)ev('whistle',-1,`Half-time: ${S.g[0]}–${S.g[1]}`);
  if(S.m>=90){
    S.done=true;run=false;clearInterval(tm);
    ev('whistle',-1,`Full-time: ${T[0].n} ${S.g[0]}–${S.g[1]} ${T[1].n}`);
  }
  paint();
}