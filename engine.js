// engine.js: the match engine.
// init() starts a match, loop() runs the timer, step() plays one match minute.

function init() {
  S = {
    m: 0,
    g: [0, 0],
    sh: [0, 0],
    sot: [0, 0],
    co: [0, 0],
    fo: [0, 0],
    yc: [0, 0],
    rc: [0, 0],
    xg: [0, 0],
    p: [50, 50],
    hist: [{ m: 0, x: [0, 0] }],
    goals: [],
    ev: [],
    ycPlayers: [{}, {}],
    sentOff: [{}, {}],
    done: false
  };

  $('n0').textContent = T[0].n;
  $('n1').textContent = T[1].n;
  $('k0').textContent = T[0].n;
  $('k1').textContent = T[1].n;

  $('stats').innerHTML = ROWS.map(r => `
    <div class="row">
      <div class="l">${r[0]}</div>
      <div class="vals">
        <span id="${r[1]}0"></span>
        <div class="bar">
          <i id="${r[1]}a"></i>
          <i id="${r[1]}b"></i>
        </div>
        <span id="${r[1]}1"></span>
      </div>
    </div>
  `).join('');

  $('tl').innerHTML = '';
  run = true;

  ev('whistle', -1, 'Kick-off: ' + T[0].n + ' vs ' + T[1].n);
  paint();
  loop();
}

function loop() {
  clearInterval(tm);

  if (run && !S.done) {
    tm = setInterval(step, 1000 / speed);
  }
}

function step() {
  if (S.done) return;

  S.m++;

  const x = Math.max(36, Math.min(64, S.p[0] + (Math.random() - 0.5) * 5));
  S.p = [Math.round(x), 100 - Math.round(x)];

  const t = Math.random() * 100 < x ? 0 : 1;
  const o = 1 - t;
  const r = Math.random();
  const k = T[t].atk;

  // Attack and shot
  if (r < 0.15 * k) {
    S.sh[t]++;

    const q = +(0.03 + Math.random() * 0.27).toFixed(2);
    S.xg[t] += q;

    if (Math.random() < 0.45) {
      S.sot[t]++;

      if (Math.random() < Math.min(0.6, q * 1.6 + 0.08)) {
        S.g[t]++;
        S.goals.push({ m: S.m, t });

        ev('goal', t, `Goal! ${pick(T[t].pl)} scores for ${T[t].n} (${q} xG)`);
      } else {
        ev('save', t, `${pick(T[t].pl)} tests the keeper, saved`);
      }
    } else if (q > 0.17) {
      ev('miss', t, `${pick(T[t].pl)} sends a big chance wide`);
    }
  }

  // Corner
  else if (r < 0.24) {
    S.co[t]++;
  }

  // Foul and cards
  else if (r < 0.38) {
    S.fo[o]++;

    // Pick a player who has not already been sent off.
    const availablePlayers = T[o].pl.filter(
      player => !S.sentOff[o][player]
    );

    // If every player is marked as sent off, use a fallback player.
    const player = availablePlayers.length
      ? pick(availablePlayers)
      : pick(T[o].pl);

    const cardRoll = Math.random();

    // Direct red card: independent check, so it can actually occur.
    if (cardRoll < 0.012) {
      S.rc[o]++;
      S.sentOff[o][player] = true;

      ev('red', o, `Red card! ${player} is sent off`);
    }

    // Yellow card
    else if (cardRoll < 0.212) {
      S.yc[o]++;

      S.ycPlayers[o][player] = (S.ycPlayers[o][player] || 0) + 1;

      // Second yellow for this player results in a red card.
      if (S.ycPlayers[o][player] >= 2) {
        S.rc[o]++;
        S.sentOff[o][player] = true;

        ev(
          'red',
          o,
          `Second yellow card! ${player} is sent off`
        );
      } else {
        ev('yellow', o, `Yellow card for ${player}`);
      }
    }
  }

  // Save the xG history for the chart.
  S.hist.push({
    m: S.m,
    x: [S.xg[0], S.xg[1]]
  });

  // Half-time
  if (S.m === 45) {
    ev('whistle', -1, `Half-time: ${S.g[0]}–${S.g[1]}`);
  }

  // Full-time
  if (S.m >= 90) {
    S.done = true;
    run = false;
    clearInterval(tm);

    ev(
      'whistle',
      -1,
      `Full-time: ${T[0].n} ${S.g[0]}–${S.g[1]} ${T[1].n}`
    );
  }

  paint();
}