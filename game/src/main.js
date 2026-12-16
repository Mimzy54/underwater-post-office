// main.js — game state, input, tide timer, scoring and overlays.
// The pictures themselves live in scenes.js; this file only runs the hunt.
'use strict';

const $ = (id) => document.getElementById(id);
const boards = [$('boardA'), $('boardB')];
const contexts = boards.map((b) => b.getContext('2d'));

const game = {
  sceneIndex: 0,
  found: new Set(),
  missed: [],          // wrong marks {x, y, until}
  hintRing: null,      // {x, y, until}
  cursor: { board: 0, x: 320, y: 240, visible: false },
  secondsLeft: 0,
  score: 0,
  hintsLeft: 3,
  combo: 0,
  paused: false,
  finished: false,
  startedAt: 0,
  lastTick: 0,
  shotMode: false,
};

function scene() { return SCENES[game.sceneIndex]; }
function remaining() { return scene().differences.length - game.found.size; }

function say(words) { $('status').textContent = words; }

function formatTime(totalSeconds) {
  const s = Math.max(0, Math.ceil(totalSeconds));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}

/* ---------------- painting ---------------- */

function drawMarker(ctx, d, colour, tickColour) {
  ctx.beginPath();
  ctx.arc(d.x, d.y, d.r + 4, 0, Math.PI * 2);
  ctx.strokeStyle = colour; ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath();
  ctx.arc(d.x, d.y, d.r + 4, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1.6; ctx.stroke();
  // brass tick badge at the top-right of the ring
  const bx = d.x + (d.r + 4) * 0.72, by = d.y - (d.r + 4) * 0.72;
  ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2);
  ctx.fillStyle = tickColour; ctx.fill();
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(bx - 6, by); ctx.lineTo(bx - 1.5, by + 5); ctx.lineTo(bx + 7, by - 5.5);
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.4; ctx.lineCap = 'round'; ctx.stroke();
}

function paintBoard(which) {
  const ctx = contexts[which];
  const switches = which === 1
    ? new Set(scene().differences.map((d) => d.id))
    : new Set();
  scene().paint(ctx, switches);

  const now = performance.now();
  for (const d of scene().differences) {
    if (game.found.has(d.id)) drawMarker(ctx, d, '#2e9e5b', '#c9a45c');
    else if (game.finished && game.secondsLeft <= 0) drawMarker(ctx, d, '#e63946', '#e63946');
  }
  game.missed = game.missed.filter((m) => m.until > now);
  for (const m of game.missed) {
    if (m.board !== which) continue;
    ctx.beginPath();
    ctx.moveTo(m.x - 14, m.y - 14); ctx.lineTo(m.x + 14, m.y + 14);
    ctx.moveTo(m.x + 14, m.y - 14); ctx.lineTo(m.x - 14, m.y + 14);
    ctx.strokeStyle = '#e63946'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.stroke();
  }
  if (game.hintRing && game.hintRing.until > now) {
    const pulse = 1 + 0.12 * Math.sin(now / 130);
    ctx.beginPath();
    ctx.arc(game.hintRing.x, game.hintRing.y, 52 * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 6; ctx.stroke();
    ctx.beginPath();
    ctx.arc(game.hintRing.x, game.hintRing.y, 62 * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,209,102,0.55)'; ctx.lineWidth = 3; ctx.stroke();
  }
  if (game.cursor.visible && game.cursor.board === which && !game.finished) {
    ctx.beginPath();
    ctx.arc(game.cursor.x, game.cursor.y, 30, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath();
    ctx.arc(game.cursor.x, game.cursor.y, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = '#ffd166'; ctx.fill();
  }
  if (game.paused && !game.finished) {
    ctx.fillStyle = 'rgba(6,38,48,0.88)';
    ctx.fillRect(0, 0, SCENE_W, SCENE_H);
    Paint.text(ctx, '⏸  Paused', SCENE_W / 2, SCENE_H / 2 - 16, 44, '#ffe9a8');
    Paint.text(ctx, 'the tide is holding its breath…', SCENE_W / 2, SCENE_H / 2 + 26, 19, '#cfeef2', 'center', '400');
  }
}

function paintAll() { paintBoard(0); paintBoard(1); }

function refreshHud() {
  $('sceneName').textContent = scene().title;
  $('sceneSub').textContent = scene().subtitle;
  $('remainingCount').textContent = String(remaining());
  $('timerText').textContent = formatTime(game.secondsLeft);
  $('scoreText').textContent = String(game.score);
  $('hintText').textContent = String(game.hintsLeft);
  const frac = Math.max(0, game.secondsLeft / scene().seconds);
  $('timerFill').style.width = (frac * 100).toFixed(1) + '%';
  $('timerBar').classList.toggle('low', game.secondsLeft <= 30);
  const dots = $('dots');
  dots.innerHTML = '';
  scene().differences.forEach((d) => {
    const dot = document.createElement('span');
    if (game.found.has(d.id)) dot.className = 'found';
    dots.appendChild(dot);
  });
  $('hintBtn').disabled = game.hintsLeft <= 0 || game.finished || game.paused;
  $('pauseBtn').textContent = game.paused ? '▶ Resume' : '⏸ Pause';
}

/* ---------------- flow ---------------- */

function startScene(index, keepScore) {
  game.sceneIndex = ((index % SCENES.length) + SCENES.length) % SCENES.length;
  game.found = new Set();
  game.missed = [];
  game.hintRing = null;
  game.secondsLeft = scene().seconds;
  game.hintsLeft = 3;
  game.combo = 0;
  game.paused = false;
  game.finished = false;
  if (!keepScore) game.score = 0;
  game.cursor = { board: 0, x: 320, y: 240, visible: false };
  closeOverlay();
  say(scene().title + ' — ten differences are hiding. Mark one in either picture.');
  refreshHud();
  paintAll();
}

function starsFor() {
  if (game.secondsLeft >= scene().seconds * 0.45 && game.hintsLeft === 3) return 3;
  if (game.secondsLeft >= scene().seconds * 0.2) return 2;
  return 1;
}

function saveStars(stars) {
  try {
    const key = 'underwater-post-office-stars';
    const saved = JSON.parse(localStorage.getItem(key) || '{}');
    if (!saved[scene().id] || saved[scene().id] < stars) {
      saved[scene().id] = stars;
      localStorage.setItem(key, JSON.stringify(saved));
    }
  } catch (err) { /* private mode: stars simply do not persist */ }
}

function loadStars() {
  try {
    return JSON.parse(localStorage.getItem('underwater-post-office-stars') || '{}');
  } catch (err) { return {}; }
}

function winScene() {
  game.finished = true;
  const bonus = Math.ceil(game.secondsLeft) * 5;
  game.score += bonus;
  const stars = starsFor();
  saveStars(stars);
  refreshHud(); paintAll();
  const last = game.sceneIndex === SCENES.length - 1;
  openOverlay(
    '<h2>✉ Delivery complete!</h2>' +
    '<div class="stars">' + '★'.repeat(stars) + '☆'.repeat(3 - stars) + '</div>' +
    '<p>Every difference in <b>' + scene().title + '</b> found with ' +
    formatTime(game.secondsLeft) + ' of tide to spare.</p>' +
    '<p>Time bonus <b>+' + bonus + '</b> · Score <b>' + game.score + '</b></p>' +
    '<p>' + (last
      ? 'That was the last delivery — the whole round is sorted. The post office salutes you.'
      : 'The next delivery is already bobbing at the dock.') + '</p>' +
    '<p><button type="button" id="ovNext">' + (last ? 'Play the round again' : 'Next delivery →') + '</button> ' +
    '<button type="button" id="ovMenu">Scene menu</button></p>'
  );
  $('ovNext').addEventListener('click', () => startScene(game.sceneIndex + 1, true));
  $('ovMenu').addEventListener('click', showMenu);
  say('Delivery complete. All ten differences found.');
}

function loseScene() {
  game.finished = true;
  game.secondsLeft = 0;
  refreshHud(); paintAll();
  const missed = scene().differences.filter((d) => !game.found.has(d.id));
  openOverlay(
    '<h2>🌊 The tide went out…</h2>' +
    '<p>' + missed.length + ' difference' + (missed.length === 1 ? '' : 's') +
    ' slipped away in <b>' + scene().title + '</b>. They are ringed in red on both pictures.</p>' +
    '<ul class="missed">' + missed.map((d) => '<li>' + d.label + '.</li>').join('') + '</ul>' +
    '<p>Score <b>' + game.score + '</b></p>' +
    '<p><button type="button" id="ovRetry">Try this delivery again</button> ' +
    '<button type="button" id="ovMenu">Scene menu</button></p>'
  );
  $('ovRetry').addEventListener('click', () => startScene(game.sceneIndex, true));
  $('ovMenu').addEventListener('click', showMenu);
  say('Time up. ' + missed.length + ' differences were missed; they are ringed in red.');
}

function markAt(board, x, y) {
  if (game.finished || game.paused) return;
  const hit = scene().differences.find((d) =>
    !game.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 6);
  if (hit) {
    game.found.add(hit.id);
    game.combo += 1;
    const gained = 100 + (game.combo - 1) * 20;
    game.score += gained;
    if (game.hintRing && Math.hypot(game.hintRing.x - hit.x, game.hintRing.y - hit.y) < 60) {
      game.hintRing = null;
    }
    say('Found one! ' + hit.label + '. +' + gained + ' points, ' +
      remaining() + ' still to find.');
    refreshHud(); paintAll();
    if (remaining() === 0) winScene();
  } else {
    game.combo = 0;
    game.secondsLeft = Math.max(0, game.secondsLeft - 5);
    game.missed.push({ board, x, y, until: performance.now() + 900 });
    say('No difference there — the tide takes 5 seconds.');
    refreshHud(); paintAll();
    if (game.secondsLeft <= 0) loseScene();
  }
}

function useHint() {
  if (game.finished || game.paused || game.hintsLeft <= 0) return;
  const left = scene().differences.filter((d) => !game.found.has(d.id));
  if (!left.length) return;
  const pick = left[Math.floor(Math.random() * left.length)];
  game.hintsLeft -= 1;
  game.score = Math.max(0, game.score - 50);
  game.combo = 0;
  game.hintRing = { x: pick.x, y: pick.y, until: performance.now() + 2600 };
  say('A gold ring pulses around one hiding place. −50 points.');
  refreshHud(); paintAll();
}

function togglePause() {
  if (game.finished) return;
  game.paused = !game.paused;
  say(game.paused ? 'Paused. The pictures are covered.' : 'Back to the hunt.');
  refreshHud(); paintAll();
}

/* ---------------- overlays & menu ---------------- */

function openOverlay(html) {
  $('overlayPanel').innerHTML = html;
  $('overlay').classList.add('open');
  const first = $('overlayPanel').querySelector('button');
  if (first) first.focus();
}
function closeOverlay() { $('overlay').classList.remove('open'); }

function showMenu() {
  const stars = loadStars();
  openOverlay(
    '<h2>✉ The Underwater Post Office</h2>' +
    '<p>Four deliveries, ten differences each. Pick a scene — or press 1–4. ' +
    'A wrong mark costs 5 seconds of tide; a hint costs 50 points.</p>' +
    '<div class="menu-grid" id="menuGrid"></div>' +
    '<p><button type="button" id="ovClose">Back to the pictures</button></p>'
  );
  const grid = $('menuGrid');
  SCENES.forEach((s, i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'menu-card';
    const mini = document.createElement('canvas');
    mini.width = SCENE_W; mini.height = SCENE_H;
    s.paint(mini.getContext('2d'), new Set());
    const won = stars[s.id] || 0;
    card.appendChild(mini);
    const t = document.createElement('div'); t.className = 't';
    t.textContent = (i + 1) + '. ' + s.title;
    const sub = document.createElement('div'); sub.className = 's';
    sub.textContent = s.subtitle + ' · ' + formatTime(s.seconds);
    const st = document.createElement('div'); st.className = 'st';
    st.textContent = won ? '★'.repeat(won) + '☆'.repeat(3 - won) : '';
    card.appendChild(t); card.appendChild(sub); card.appendChild(st);
    card.addEventListener('click', () => startScene(i, true));
    grid.appendChild(card);
  });
  $('ovClose').addEventListener('click', closeOverlay);
}

/* ---------------- input ---------------- */

function boardPoint(board, event) {
  const rect = boards[board].getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * SCENE_W,
    y: ((event.clientY - rect.top) / rect.height) * SCENE_H,
  };
}

boards.forEach((canvas, board) => {
  canvas.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    const p = boardPoint(board, event);
    game.cursor = { board, x: p.x, y: p.y, visible: false };
    markAt(board, p.x, p.y);
  });
});

document.addEventListener('keydown', (event) => {
  const key = event.key;
  if (key === 'Escape') { showMenu(); return; }
  if ($('overlay').classList.contains('open')) {
    if (['1', '2', '3', '4'].includes(key)) startScene(Number(key) - 1, true);
    return;
  }
  const step = event.shiftKey ? 36 : 14;
  const move = (dx, dy) => {
    game.cursor.visible = true;
    game.cursor.x = Math.min(SCENE_W - 8, Math.max(8, game.cursor.x + dx));
    game.cursor.y = Math.min(SCENE_H - 8, Math.max(8, game.cursor.y + dy));
    paintAll();
  };
  switch (key) {
    case 'ArrowLeft': event.preventDefault(); move(-step, 0); break;
    case 'ArrowRight': event.preventDefault(); move(step, 0); break;
    case 'ArrowUp': event.preventDefault(); move(0, -step); break;
    case 'ArrowDown': event.preventDefault(); move(0, step); break;
    case 'Enter': case ' ':
      if (game.cursor.visible) {
        event.preventDefault();
        markAt(game.cursor.board, game.cursor.x, game.cursor.y);
      }
      break;
    case 'Tab':
      event.preventDefault();
      game.cursor.board = 1 - game.cursor.board;
      game.cursor.visible = true;
      say('Brass ring on the ' + (game.cursor.board ? 'second' : 'first') + ' picture.');
      paintAll();
      break;
    case 'h': case 'H': useHint(); break;
    case 'p': case 'P': togglePause(); break;
    case 'r': case 'R': startScene(game.sceneIndex, true); break;
    case '1': case '2': case '3': case '4':
      startScene(Number(key) - 1, true); break;
    default: break;
  }
});

$('hintBtn').addEventListener('click', useHint);
$('pauseBtn').addEventListener('click', togglePause);
$('restartBtn').addEventListener('click', () => startScene(game.sceneIndex, true));
$('menuBtn').addEventListener('click', showMenu);
$('nextBtn').addEventListener('click', () => startScene(game.sceneIndex + 1, true));
$('overlay').addEventListener('pointerdown', (event) => {
  if (event.target === $('overlay')) closeOverlay();
});

/* ---------------- clock ---------------- */

function tick(now) {
  const dt = Math.min(0.1, (now - game.lastTick) / 1000 || 0);
  game.lastTick = now;
  if (!game.paused && !game.finished && !game.shotMode &&
      !$('overlay').classList.contains('open')) {
    game.secondsLeft -= dt;
    if (game.secondsLeft <= 0) {
      loseScene();
    } else {
      refreshHud();
    }
  }
  if (game.hintRing || game.missed.length) paintAll();
  requestAnimationFrame(tick);
}

/* ---------------- boot (with screenshot staging) ---------------- */

(function boot() {
  const params = new URLSearchParams(location.search);
  const shot = params.get('shot');
  if (shot !== null) {
    // Deterministic staging for screenshots: ?shot=<scene 1-4>&found=<n>
    game.shotMode = true;
    const index = Math.min(SCENES.length - 1, Math.max(0, Number(shot) - 1 || 0));
    startScene(index, false);
    const foundCount = Math.min(9, Math.max(0, Number(params.get('found')) || 0));
    scene().differences.slice(0, foundCount).forEach((d, i) => {
      game.found.add(d.id);
      game.score += 100 + i * 20;
    });
    game.secondsLeft = scene().seconds - 47;
    game.combo = foundCount;
    say('Found ' + foundCount + ' so far — ' + remaining() +
      ' differences still to find in ' + scene().title + '.');
    refreshHud(); paintAll();
  } else {
    startScene(0, false);
    showMenu();
  }
  game.lastTick = performance.now();
  requestAnimationFrame(tick);
})();
