// ui.js: drawing. paint() updates the whole screen from state S, chart() draws the xG chart.

function paint(){
  $('score').textContent=S.g[0]+' – '+S.g[1];
  $('clock').textContent=S.done?'Full time':!run?'Paused at '+S.m+'’':S.m===45?'Half-time':S.m+'’';
  $('fill').style.width=S.m/90*100+'%';
  $('marks').innerHTML='<i class="ht"></i>'+S.goals.map(g=>`<b style="left:${g.m/90*100}%;background:${g.t?'#8c8c8c':'#fff'}"></b>`).join('');
  ROWS.forEach(r=>{
    const v=S[r[1]],suf=r[2]||'';
    $(r[1]+'0').textContent=v[0]+suf;$(r[1]+'1').textContent=v[1]+suf;
    const tot=v[0]+v[1];
    $(r[1]+'a').style.flexGrow=tot?v[0]/tot*100:50;
    $(r[1]+'b').style.flexGrow=tot?v[1]/tot*100:50;
  });
  $('pp').textContent=S.done?'Match over':run?'Pause':'Resume';
  $('pp').disabled=S.done;
  document.querySelectorAll('[data-s]').forEach(b=>b.classList.toggle('on',+b.dataset.s===speed));
  document.querySelectorAll('[data-f]').forEach(b=>b.classList.toggle('on',b.dataset.f===filter));
  renderScoreAtMinute();
  chart();
}

function chart(){
  const c=$('cv'),w=c.clientWidth,h=c.clientHeight,d=window.devicePixelRatio||1;
  c.width=w*d;c.height=h*d;
  const g=c.getContext('2d');g.scale(d,d);
  const cs=getComputedStyle(document.documentElement),col=n=>cs.getPropertyValue(n).trim();
  const pad={l:32,r:8,t:8,b:22},W=w-pad.l-pad.r,H=h-pad.t-pad.b;
  const mx=Math.max(1,S.xg[0],S.xg[1])*1.15;
  const X=m=>pad.l+m/90*W,Y=v=>pad.t+H-v/mx*H;
  g.font='12px Inter, sans-serif';g.lineWidth=1;
  for(let i=0;i<=3;i++){
    const v=mx*i/3,y=Y(v);
    g.strokeStyle=col('--bd');g.beginPath();g.moveTo(pad.l,y);g.lineTo(w-pad.r,y);g.stroke();
    g.fillStyle=col('--mu');g.fillText(v.toFixed(1),2,y+4);
  }
  g.fillStyle=col('--mu');
  [0,15,30,45,60,75,90].forEach(m=>g.fillText(m+'’',X(m)-8,h-6));
  [0,1].forEach(t=>{
    const c1=col(t?'--b':'--a');
    g.strokeStyle=c1;g.lineWidth=2.5;g.setLineDash(t?[7,5]:[]);g.beginPath();
    S.hist.forEach((p,i)=>{const x=X(p.m),y=Y(p.x[t]);i?g.lineTo(x,y):g.moveTo(x,y)});
    g.stroke();g.setLineDash([]);
    g.fillStyle=c1;
    S.goals.filter(q=>q.t===t).forEach(q=>{g.beginPath();g.arc(X(q.m),Y(S.hist[q.m].x[t]),5,0,7);g.fill()});
  });
}

function renderSquads() {
  const container = $('squads');
  if (!container) return;

  container.innerHTML = T.map(team => `
    <div class="squad">
      <h3>${team.n}</h3>
      <ul>${team.pl.map(player => `<li>${player}</li>`).join('')}</ul>
    </div>
  `).join('');
}

function renderScoreAtMinute() {
  const slider = $('scoreMinute');
  if (!slider) return;

  slider.max = S.m;
  const minute = Math.min(Number(slider.value) || 0, S.m);
  slider.value = minute;

  $('selectedMinute').textContent = minute;

  const scoreAtMinute = [0, 0];
  S.goals.forEach(goal => {
    if (goal.m <= minute) scoreAtMinute[goal.t]++;
  });

  $('scoreTeam0').textContent = T[0].n;
  $('scoreTeam1').textContent = T[1].n;
  $('scoreValue0').textContent = scoreAtMinute[0];
  $('scoreValue1').textContent = scoreAtMinute[1];
}
