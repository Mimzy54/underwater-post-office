// scenes.js — the four deliveries of The Underwater Post Office.
// Each scene is ONE painting routine. The first picture is painted with no
// switches on; the second picture is the same routine with that scene's ten
// difference switches on, so the twins can only differ where a difference
// says they do. Decoration uses fixed coordinates, never paint-time chance.
'use strict';

const SCENE_W = 640;
const SCENE_H = 480;
const HIT_R = 40;

function diff(id, x, y, label) { return { id, x, y, r: HIT_R, label }; }

/* ------------------------------------------------------------------ */
/* 1. The Sorting Hall                                                 */
/* ------------------------------------------------------------------ */
function paintSortingHall(ctx, on) {
  const P = Paint;
  P.wash(ctx, 0, 0, SCENE_W, SCENE_H, '#1d6f7a', '#0f4653');
  // wall panels and wainscot
  for (let i = 0; i < 8; i++) P.rect(ctx, i * 80 + 4, 0, 3, 360, 'rgba(255,255,255,0.07)');
  P.rect(ctx, 0, 352, SCENE_W, 10, '#c9a45c');
  P.wash(ctx, 0, 362, SCENE_W, 118, '#7a5a38', '#5d4226');
  for (let i = 0; i < 9; i++) P.line(ctx, i * 80, 362, i * 80 - 30, 480, 'rgba(0,0,0,0.18)', 3);
  P.bubbles(ctx, 16, 11, 'rgba(210,245,250,0.35)');

  // tide clock (difference: the hands move)
  P.circle(ctx, 90, 85, 46, '#f4e8c8', '#8a6d3b', 7);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    P.line(ctx, 90 + Math.cos(a) * 36, 85 + Math.sin(a) * 36, 90 + Math.cos(a) * 42, 85 + Math.sin(a) * 42, '#8a6d3b', 3);
  }
  const hourA = on.has('clock') ? -0.5 : -2.2;
  const minA = on.has('clock') ? 2.6 : 0.9;
  P.line(ctx, 90, 85, 90 + Math.cos(hourA) * 24, 85 + Math.sin(hourA) * 24, '#17303a', 6);
  P.line(ctx, 90, 85, 90 + Math.cos(minA) * 34, 85 + Math.sin(minA) * 34, '#17303a', 4);
  P.circle(ctx, 90, 85, 5, '#c9503c');
  P.text(ctx, 'TIDE', 90, 112, 13, '#8a6d3b');

  // three portholes; the middle fish swims away (difference)
  [195, 300, 405].forEach((cx, i) => {
    P.circle(ctx, cx, 82, 42, '#9fd8e8', '#c9a45c', 8);
    P.circle(ctx, cx, 82, 34, '#5fb6cf');
    P.ellipse(ctx, cx - 10, 66, 18, 8, 'rgba(255,255,255,0.5)', -0.4);
    for (let b = 0; b < 6; b++) {
      const a = (b * Math.PI) / 3;
      P.circle(ctx, cx + Math.cos(a) * 42, 82 + Math.sin(a) * 42, 3.4, '#7c5f2e');
    }
    if (i === 0) P.fish(ctx, cx - 4, 88, 17, '#f2a541', '#d97b2f', 1);
    if (i === 2) P.fish(ctx, cx + 4, 76, 15, '#e86a92', '#c94f78', -1);
  });
  if (!on.has('porthole-fish')) P.fish(ctx, 300, 86, 18, '#ffd166', '#e0a83c', 1);
  else P.bubbles(ctx, 3, 77, 'rgba(255,255,255,0.7)');

  // framed stamp on the wall (difference: colour and motif)
  P.roundRect(ctx, 458, 38, 88, 96, 6, '#6d4c2f');
  P.roundRect(ctx, 466, 46, 72, 80, 3, on.has('stamp') ? '#7fb069' : '#c9503c');
  P.roundRect(ctx, 473, 53, 58, 52, 2, '#fdf6e0');
  if (on.has('stamp')) P.starfish(ctx, 502, 79, 19, '#e86a92', '#fff3f6');
  else P.fish(ctx, 502, 79, 21, '#2a7f9e', '#1d5f78', 1);
  P.text(ctx, on.has('stamp') ? '2 SHELLS' : '5 SHELLS', 502, 116, 13, '#fdf6e0');

  // pigeonhole shelf with letters
  P.roundRect(ctx, 36, 168, 150, 104, 6, '#6d4c2f');
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    const x = 46 + c * 36, y = 178 + r * 32;
    P.roundRect(ctx, x, y, 30, 26, 3, '#4a3520');
    if ((r * 4 + c) % 3 !== 1) P.envelope(ctx, x + 15, y + 14, 24, 15, '#fdf6e0', ['#c9503c', '#2a7f9e', '#e0a83c'][(r + c) % 3]);
  }
  P.text(ctx, 'IN · OUT', 92, 286, 12, '#f4e8c8');

  // the clerk, an octopus in a waistcoat (difference: bow tie colour)
  P.octopus(ctx, 205, 205, 52, '#e8836b', 'rgba(255,220,200,0.55)');
  P.poly(ctx, [[168, 248], [242, 248], [232, 300], [178, 300]], '#2a5d8a');
  P.poly(ctx, [[192, 248], [218, 248], [205, 282]], '#fdf6e0');
  const tie = on.has('bow-tie') ? '#7fb069' : '#c9503c';
  P.poly(ctx, [[205, 265], [182, 252], [182, 278]], tie);
  P.poly(ctx, [[205, 265], [228, 252], [228, 278]], tie);
  P.circle(ctx, 205, 265, 7, tie);
  P.circle(ctx, 205, 292, 4, '#f2c14e');

  // counter
  P.roundRect(ctx, 120, 308, 420, 22, 6, '#a97c50', '#6d4c2f', 3);
  P.rect(ctx, 132, 330, 396, 74, '#7a5a38');
  for (let i = 0; i < 5; i++) P.roundRect(ctx, 146 + i * 78, 342, 62, 50, 4, null, 'rgba(0,0,0,0.25)', 3);

  // stack of letters on the counter (difference: the stack shrinks)
  const stackH = on.has('letter-stack') ? 2 : 5;
  for (let i = 0; i < stackH; i++) {
    P.envelope(ctx, 385 + (i % 2 ? 3 : -3), 302 - i * 11, 74, 30, i % 2 ? '#f7ecd2' : '#fdf6e0', '#2a7f9e');
  }
  P.envelope(ctx, 292, 296, 66, 28, '#fdf6e0', '#c9503c');

  // service bell becomes a letter (difference)
  if (on.has('bell')) {
    P.envelope(ctx, 505, 335, 76, 42, '#fdf6e0', '#7fb069');
  } else {
    P.ellipse(ctx, 505, 352, 34, 8, '#8a6d3b');
    ctx.beginPath(); ctx.arc(505, 350, 30, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = '#f2c14e'; ctx.fill();
    P.ellipse(ctx, 492, 330, 10, 16, 'rgba(255,255,255,0.55)', -0.4);
    P.circle(ctx, 505, 316, 7, '#c9503c');
    P.text(ctx, 'RING', 505, 372, 12, '#f4e8c8');
  }

  // parcel waiting for collection (difference: ribbon colour)
  P.roundRect(ctx, 556, 322, 76, 62, 5, '#c8a06a', '#8a6d3b', 3);
  const ribbon = on.has('parcel-ribbon') ? '#2a7f9e' : '#c9503c';
  P.rect(ctx, 588, 322, 12, 62, ribbon);
  P.rect(ctx, 556, 346, 76, 12, ribbon);
  P.circle(ctx, 594, 352, 8, ribbon);
  P.roundRect(ctx, 562, 330, 30, 18, 2, '#fdf6e0');
  P.line(ctx, 566, 336, 588, 336, '#8a6d3b', 2);
  P.line(ctx, 566, 342, 582, 342, '#8a6d3b', 2);

  // hanging lamp (difference: shade colour)
  P.line(ctx, 585, 128, 585, 178, '#17303a', 4);
  P.poly(ctx, [[552, 228], [618, 228], [600, 182], [570, 182]], on.has('lamp') ? '#2a9d8f' : '#e76f51');
  P.circle(ctx, 585, 232, 10, '#ffe9a8');
  P.ellipse(ctx, 585, 262, 44, 12, 'rgba(255,233,168,0.18)');

  // rug with a starfish (difference: starfish colour)
  P.ellipse(ctx, 150, 428, 128, 34, '#8e3b46');
  P.ellipse(ctx, 150, 428, 104, 25, '#a84a57');
  P.starfish(ctx, 110, 425, 24, on.has('rug-star') ? '#2a9d8f' : '#f2c14e', '#fff7e0');
  P.starfish(ctx, 196, 434, 15, '#e8836b', '#fff7e0');

  // potted coral by the counter (difference: coral colour)
  P.poly(ctx, [[272, 452], [328, 452], [318, 404], [282, 404]], '#b56545');
  P.rect(ctx, 276, 396, 48, 12, '#9c5236');
  P.coralBranch(ctx, 300, 398, 52, on.has('coral') ? '#7fb069' : '#e86a92');
  P.coralBranch(ctx, 282, 398, 34, on.has('coral') ? '#a7c957' : '#f2a0b5');
  P.coralBranch(ctx, 318, 398, 38, on.has('coral') ? '#5a9367' : '#d94f7a');

  // floor details: dropped stamps and a shell
  P.shell(ctx, 470, 446, 20, '#f4c6a5');
  P.shell(ctx, 60, 452, 15, '#e8a2b8');
  P.roundRect(ctx, 402, 436, 26, 32, 2, '#fdf6e0');
  P.fish(ctx, 415, 450, 8, '#2a7f9e', '#1d5f78', 1);
}

/* ------------------------------------------------------------------ */
/* 2. The Coral Postbox Garden                                         */
/* ------------------------------------------------------------------ */
function paintPostboxGarden(ctx, on) {
  const P = Paint;
  P.wash(ctx, 0, 0, SCENE_W, SCENE_H, '#2a9d8f', '#14666e');
  // god rays
  for (let i = 0; i < 5; i++) {
    P.poly(ctx, [[60 + i * 130, 0], [120 + i * 130, 0], [70 + i * 130, 340], [0 + i * 130, 340]], 'rgba(255,246,200,0.10)');
  }
  P.wash(ctx, 0, 388, SCENE_W, 92, '#e8d29a', '#cbb273');
  for (let i = 0; i < 26; i++) {
    P.circle(ctx, 12 + P.scatter(300 + i) * 616, 398 + P.scatter(400 + i) * 70, 2.4, 'rgba(140,110,60,0.5)');
  }
  P.bubbles(ctx, 20, 41, 'rgba(225,250,250,0.4)');

  // school of fish (difference: their colour)
  const school = on.has('school') ? ['#e86a92', '#c94f78'] : ['#ffd166', '#e0a83c'];
  [[110, 90], [64, 62], [158, 60], [78, 122], [150, 124], [112, 146]].forEach(([x, y], i) => {
    P.fish(ctx, x, y, 19 - (i % 3) * 3, school[0], school[1], 1);
  });
  P.fish(ctx, 540, 150, 16, '#7fb069', '#5a9367', -1);
  P.fish(ctx, 588, 118, 13, '#7fb069', '#5a9367', -1);

  // one giant bubble (difference: it appears)
  if (on.has('big-bubble')) {
    P.circle(ctx, 505, 85, 44, 'rgba(220,250,255,0.30)', '#ffffff', 4);
    P.ellipse(ctx, 488, 64, 15, 8, 'rgba(255,255,255,0.75)', -0.6);
    P.envelope(ctx, 505, 88, 46, 28, '#fdf6e0', '#c9503c');
  } else {
    P.circle(ctx, 478, 70, 9, null, 'rgba(255,255,255,0.7)', 2);
    P.circle(ctx, 522, 104, 6, null, 'rgba(255,255,255,0.7)', 2);
    P.circle(ctx, 505, 62, 5, null, 'rgba(255,255,255,0.7)', 2);
  }

  // signpost (difference: the arrow flips)
  P.rect(ctx, 579, 196, 12, 150, '#6d4c2f');
  P.circle(ctx, 585, 192, 10, '#c9a45c');
  const flip = on.has('signpost');
  P.poly(ctx, flip
    ? [[640, 214], [540, 214], [522, 230], [540, 246], [640, 246]]
    : [[530, 214], [622, 214], [640, 230], [622, 246], [530, 246]], '#a97c50', '#6d4c2f', 3);
  P.text(ctx, 'POST', flip ? 592 : 578, 231, 17, '#fdf6e0');
  P.poly(ctx, [[530, 262], [612, 262], [594, 276], [612, 290], [530, 290]], '#8a6d3b', '#6d4c2f', 3);
  P.text(ctx, 'REEF', 572, 277, 14, '#fdf6e0');

  // the turtle postie (difference: the star on her shell)
  P.ellipse(ctx, 222, 222, 34, 16, '#5a9367', 0.7);
  P.ellipse(ctx, 352, 228, 34, 15, '#5a9367', -0.7);
  P.ellipse(ctx, 285, 190, 78, 52, '#4e7d4a');
  P.ellipse(ctx, 285, 182, 64, 42, '#63945c');
  for (let i = -1; i <= 1; i++) {
    P.poly(ctx, [[285 + i * 38 - 17, 160], [285 + i * 38 + 17, 160], [285 + i * 38 + 22, 190], [285 + i * 38, 206], [285 + i * 38 - 22, 190]], 'rgba(46,84,44,0.55)');
  }
  if (!on.has('turtle-star')) P.star(ctx, 285, 176, 21, '#ffd166');
  P.circle(ctx, 372, 176, 24, '#7fb069');
  P.circle(ctx, 380, 170, 4.5, '#17303a');
  P.circle(ctx, 381.5, 168.5, 1.6, '#ffffff');
  ctx.beginPath(); ctx.arc(378, 182, 9, 0.1 * Math.PI, 0.7 * Math.PI);
  ctx.strokeStyle = '#2e542c'; ctx.lineWidth = 3; ctx.stroke();
  P.ellipse(ctx, 362, 188, 8, 5, 'rgba(244,140,120,0.7)');
  // mail satchel
  P.roundRect(ctx, 196, 196, 52, 44, 7, '#b56545', '#7c4226', 3);
  P.poly(ctx, [[196, 196], [248, 196], [222, 222]], '#9c5236');
  P.envelope(ctx, 222, 188, 40, 24, '#fdf6e0', '#2a7f9e');
  P.line(ctx, 248, 206, 330, 150, '#7c4226', 6);

  // red postbox (difference: collection flag drops)
  P.rect(ctx, 312, 384, 14, 34, '#5d2a24');
  P.rect(ctx, 356, 384, 14, 34, '#5d2a24');
  P.roundRect(ctx, 296, 286, 92, 104, 14, '#c0392b', '#7c241a', 4);
  ctx.beginPath(); ctx.arc(342, 292, 46, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = '#d64541'; ctx.fill();
  P.roundRect(ctx, 312, 306, 60, 13, 6, '#17303a');
  P.envelope(ctx, 342, 298, 44, 24, '#fdf6e0', '#e0a83c');
  P.circle(ctx, 342, 344, 17, '#fdf6e0', '#7c241a', 3);
  P.text(ctx, 'POST', 342, 345, 12, '#c0392b');
  P.text(ctx, 'LAST POST', 342, 372, 11, '#fdf6e0');
  if (on.has('flag')) {
    P.rect(ctx, 388, 330, 6, 44, '#8a6d3b');
    P.poly(ctx, [[394, 374], [394, 352], [420, 363]], '#f2c14e');
  } else {
    P.rect(ctx, 388, 286, 6, 44, '#8a6d3b');
    P.poly(ctx, [[394, 286], [394, 308], [422, 297]], '#f2c14e');
  }

  // anemone with a heart (difference: heart colour)
  for (let i = 0; i < 9; i++) {
    const a = Math.PI + (i * Math.PI) / 8;
    P.line(ctx, 455, 300, 455 + Math.cos(a) * 46, 300 + Math.sin(a) * 52, '#e86a92', 9);
    P.circle(ctx, 455 + Math.cos(a) * 46, 300 + Math.sin(a) * 52, 7, '#f2a0b5');
  }
  P.ellipse(ctx, 455, 302, 34, 16, '#c94f78');
  P.heart(ctx, 455, 262, 17, on.has('anemone-heart') ? '#2a9d8f' : '#e63946');

  // seaweed with flowers (difference: flowers gone)
  [[52, 408, 150], [84, 412, 118], [116, 410, 92]].forEach(([x, y, h], i) => {
    P.seaweed(ctx, x, y, h, i === 1 ? '#2e7d5b' : '#359668', i % 2 ? -16 : 16);
  });
  if (!on.has('seaweed-flowers')) {
    [[66, 272], [96, 306], [48, 330], [122, 332]].forEach(([x, y]) => {
      for (let p = 0; p < 5; p++) {
        const a = (p * Math.PI * 2) / 5;
        P.circle(ctx, x + Math.cos(a) * 8, y + Math.sin(a) * 8, 6.5, '#ffd6e0');
      }
      P.circle(ctx, x, y, 5, '#f2c14e');
    });
  }
  P.seaweed(ctx, 612, 416, 120, '#2e7d5b', -14);
  P.seaweed(ctx, 180, 420, 76, '#359668', 12);

  // starfish on the sand (difference: colour)
  P.starfish(ctx, 180, 415, 27, on.has('sand-star') ? '#7c5cbf' : '#f2994a', '#fff3e0');
  P.starfish(ctx, 262, 442, 16, '#e86a92', '#fff3f6');
  P.shell(ctx, 120, 448, 17, '#f4c6a5');

  // crab with a letter (difference: crab gone)
  if (!on.has('crab')) {
    P.ellipse(ctx, 430, 420, 34, 22, '#e4572e');
    P.line(ctx, 418, 402, 412, 384, '#e4572e', 5);
    P.line(ctx, 442, 402, 448, 384, '#e4572e', 5);
    P.circle(ctx, 412, 382, 8, '#ffffff'); P.circle(ctx, 448, 382, 8, '#ffffff');
    P.circle(ctx, 412, 383, 4, '#17303a'); P.circle(ctx, 448, 383, 4, '#17303a');
    P.circle(ctx, 388, 398, 17, '#f0764a'); P.circle(ctx, 472, 398, 17, '#f0764a');
    P.poly(ctx, [[388, 398], [372, 384], [404, 384]], '#e4572e');
    P.poly(ctx, [[472, 398], [456, 384], [488, 384]], '#e4572e');
    for (let i = 0; i < 3; i++) {
      P.line(ctx, 402, 432 + i * 4, 372, 446 + i * 5, '#e4572e', 6);
      P.line(ctx, 458, 432 + i * 4, 488, 446 + i * 5, '#e4572e', 6);
    }
    P.envelope(ctx, 430, 372, 42, 25, '#fdf6e0', '#c9503c');
  } else {
    P.shell(ctx, 430, 432, 20, '#f4c6a5');
    P.starfish(ctx, 478, 448, 13, '#f2c14e', '#fff7e0');
  }

  // clam shell (difference: opens to show a pearl)
  if (on.has('clam')) {
    ctx.beginPath(); ctx.arc(575, 408, 38, Math.PI * 1.05, Math.PI * 1.95); ctx.closePath();
    ctx.fillStyle = '#b388c7'; ctx.fill();
    P.ellipse(ctx, 575, 412, 40, 15, '#8e6aa8');
    P.circle(ctx, 575, 398, 15, '#fdf6ff', '#d9c6ea', 2);
    P.ellipse(ctx, 569, 392, 5, 3.4, '#ffffff', -0.5);
    P.star(ctx, 540, 366, 7, '#ffe9a8'); P.star(ctx, 612, 372, 6, '#ffe9a8');
  } else {
    P.shell(ctx, 575, 420, 38, '#b388c7');
    P.ellipse(ctx, 575, 420, 38, 9, '#8e6aa8');
  }

  P.coralBranch(ctx, 520, 414, 44, '#e8836b');
  P.coralBranch(ctx, 548, 416, 30, '#f2a0b5');
}

/* ------------------------------------------------------------------ */
/* 3. The Delivery Dock                                                */
/* ------------------------------------------------------------------ */
function paintDeliveryDock(ctx, on) {
  const P = Paint;
  P.wash(ctx, 0, 0, SCENE_W, 300, '#f7c98b', '#f2a56b');
  P.wash(ctx, 0, 292, SCENE_W, 188, '#2a7f9e', '#175d78');
  for (let i = 0; i < 22; i++) {
    const y = 310 + P.scatter(500 + i) * 150;
    P.line(ctx, P.scatter(600 + i) * 600, y, P.scatter(600 + i) * 600 + 34, y, 'rgba(255,255,255,0.35)', 3);
  }

  // sun (difference: a cloud crosses it)
  P.circle(ctx, 110, 85, 40, '#ffe3a3');
  P.circle(ctx, 110, 85, 32, '#ffd166');
  if (on.has('sun-cloud')) {
    P.ellipse(ctx, 92, 92, 42, 20, '#fdf3e3');
    P.ellipse(ctx, 128, 82, 36, 24, '#fdf3e3');
    P.ellipse(ctx, 110, 100, 46, 17, '#f7e8d2');
  }
  P.ellipse(ctx, 250, 58, 52, 16, 'rgba(255,244,224,0.9)');
  P.ellipse(ctx, 286, 48, 34, 14, 'rgba(255,244,224,0.9)');
  P.ellipse(ctx, 440, 44, 44, 14, 'rgba(255,244,224,0.85)');

  // gulls (difference: the middle gull is gone)
  const gull = (x, y, s) => {
    ctx.beginPath(); ctx.arc(x - s * 0.55, y, s * 0.55, Math.PI * 1.15, Math.PI * 1.95);
    ctx.strokeStyle = '#fdf6e0'; ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath(); ctx.arc(x + s * 0.55, y, s * 0.55, Math.PI * 1.05, Math.PI * 1.85);
    ctx.stroke();
    P.ellipse(ctx, x, y + 3, s * 0.34, s * 0.2, '#fdf6e0');
    P.poly(ctx, [[x + s * 0.3, y + 2], [x + s * 0.62, y + 5], [x + s * 0.3, y + 8]], '#f2994a');
  };
  gull(228, 104, 24);
  if (!on.has('gull')) gull(320, 72, 30);
  gull(414, 112, 22);

  // beacon tower (difference: lamp colour)
  P.poly(ctx, [[518, 292], [572, 292], [560, 150], [530, 150]], '#fdf6e0');
  P.poly(ctx, [[524, 240], [566, 240], [562, 202], [528, 202]], '#c9503c');
  P.poly(ctx, [[521, 292], [569, 292], [567, 266], [523, 266]], '#c9503c');
  P.roundRect(ctx, 524, 118, 42, 34, 4, '#17303a');
  P.circle(ctx, 545, 135, 12, on.has('beacon') ? '#7fb069' : '#ffd166');
  P.poly(ctx, [[516, 118], [574, 118], [545, 92]], '#c9503c');
  P.ellipse(ctx, 545, 300, 52, 10, 'rgba(255,255,255,0.35)');

  // mail submarine
  P.ellipse(ctx, 300, 278, 168, 54, '#e8b84b');
  P.ellipse(ctx, 300, 262, 150, 40, '#f2c95c');
  P.roundRect(ctx, 252, 196, 96, 44, 16, '#e8b84b');
  P.rect(ctx, 292, 168, 10, 32, '#8a6d3b');
  P.rect(ctx, 292, 168, 34, 8, '#8a6d3b');
  // flag (difference: flag colour)
  P.poly(ctx, [[302, 150], [302, 176], [348, 163]], on.has('sub-flag') ? '#2a9d8f' : '#c9503c');
  P.line(ctx, 302, 146, 302, 198, '#6d4c2f', 5);
  P.star(ctx, 318, 163, 7, '#fdf6e0');
  // portholes; one holds a fish, or a passenger (difference)
  [196, 262, 428].forEach((cx) => {
    P.circle(ctx, cx, 272, 23, '#9fd8e8', '#8a6d3b', 6);
    P.ellipse(ctx, cx - 6, 262, 9, 5, 'rgba(255,255,255,0.6)', -0.4);
  });
  P.circle(ctx, 360, 270, 26, '#9fd8e8', '#8a6d3b', 6);
  if (on.has('window')) {
    P.circle(ctx, 360, 264, 13, '#f4c6a5');
    ctx.beginPath(); ctx.arc(360, 260, 13, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = '#5d4226'; ctx.fill();
    P.circle(ctx, 355, 266, 2.2, '#17303a'); P.circle(ctx, 365, 266, 2.2, '#17303a');
    ctx.beginPath(); ctx.arc(360, 270, 6, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.strokeStyle = '#7c3a2d'; ctx.lineWidth = 2.4; ctx.stroke();
    P.ellipse(ctx, 360, 292, 14, 9, '#2a5d8a');
  } else {
    P.fish(ctx, 360, 272, 16, '#e86a92', '#c94f78', 1);
  }
  P.fish(ctx, 196, 274, 12, '#2a7f9e', '#1d5f78', 1);
  P.text(ctx, 'S.S. POSTAL', 300, 312, 17, '#7c5f2e');
  P.poly(ctx, [[132, 278], [98, 240], [104, 316]], '#d9a83c');
  P.circle(ctx, 140, 278, 13, '#8a6d3b');
  P.ellipse(ctx, 300, 332, 180, 12, 'rgba(255,255,255,0.4)');

  // pier
  P.rect(ctx, 0, 356, 300, 18, '#8a6d4b');
  for (let i = 0; i < 7; i++) P.rect(ctx, 12 + i * 42, 374, 14, 66, '#6d5136');
  for (let i = 0; i < 8; i++) P.line(ctx, i * 40, 356, i * 40, 374, 'rgba(0,0,0,0.25)', 3);
  // pier number board (difference: 6 becomes 9)
  P.rect(ctx, 84, 300, 10, 58, '#6d5136');
  P.roundRect(ctx, 58, 306, 64, 66, 7, '#fdf6e0', '#6d5136', 4);
  P.text(ctx, on.has('pier-number') ? '9' : '6', 90, 340, 46, '#c9503c');

  // crates on the pier (difference: stamp on the big crate)
  P.roundRect(ctx, 196, 318, 92, 40, 4, '#c8a06a', '#8a6d3b', 3);
  P.line(ctx, 196, 338, 288, 338, 'rgba(110,80,40,0.6)', 3);
  P.roundRect(ctx, 208, 356, 84, 62, 4, '#b98d57', '#8a6d3b', 3);
  P.line(ctx, 208, 387, 292, 387, 'rgba(110,80,40,0.6)', 3);
  P.roundRect(ctx, 226, 366, 48, 42, 3, on.has('crate-stamp') ? '#2a9d8f' : '#c9503c');
  if (on.has('crate-stamp')) P.star(ctx, 250, 387, 14, '#fdf6e0');
  else P.envelope(ctx, 250, 387, 36, 24, '#fdf6e0', '#c9503c');
  P.envelope(ctx, 158, 340, 52, 30, '#fdf6e0', '#2a7f9e');

  // barrel (difference: stripe colour)
  P.roundRect(ctx, 392, 356, 56, 78, 12, '#a97c50', '#6d5136', 3);
  P.rect(ctx, 392, 372, 56, 10, '#6d5136');
  P.rect(ctx, 392, 388, 56, 14, on.has('barrel') ? '#7fb069' : '#c9503c');
  P.rect(ctx, 392, 412, 56, 10, '#6d5136');
  P.ellipse(ctx, 420, 358, 28, 7, '#c8a06a');

  // crane lifting a parcel (difference: parcel ribbon)
  P.rect(ctx, 606, 180, 14, 220, '#5d6d7a');
  P.line(ctx, 613, 186, 500, 186, '#5d6d7a', 10);
  P.line(ctx, 613, 220, 540, 186, '#5d6d7a', 5);
  P.line(ctx, 560, 186, 560, 224, '#17303a', 3);
  P.roundRect(ctx, 524, 224, 72, 54, 5, '#c8a06a', '#8a6d3b', 3);
  const rib = on.has('crane-ribbon') ? '#7c5cbf' : '#c9503c';
  P.rect(ctx, 554, 224, 12, 54, rib);
  P.rect(ctx, 524, 244, 72, 12, rib);
  P.circle(ctx, 560, 250, 8, rib);
  P.line(ctx, 560, 224, 540, 208, '#17303a', 3);
  P.line(ctx, 560, 224, 580, 208, '#17303a', 3);

  // buoy (difference: repainted)
  const buoyA = on.has('buoy') ? '#2a9d8f' : '#c9503c';
  const buoyB = on.has('buoy') ? '#fdf6e0' : '#f2c14e';
  P.poly(ctx, [[540, 438], [600, 438], [588, 392], [552, 392]], buoyA);
  P.poly(ctx, [[547, 420], [593, 420], [588, 404], [552, 404]], buoyB);
  P.circle(ctx, 570, 384, 11, buoyB, '#17303a', 3);
  P.ellipse(ctx, 570, 442, 46, 9, 'rgba(255,255,255,0.45)');
  P.fish(ctx, 492, 448, 15, '#ffd166', '#e0a83c', -1);
}

/* ------------------------------------------------------------------ */
/* 4. The Stamp Vault                                                  */
/* ------------------------------------------------------------------ */
function paintStampVault(ctx, on) {
  const P = Paint;
  P.wash(ctx, 0, 0, SCENE_W, SCENE_H, '#22355e', '#101d38');
  // stone wall
  for (let r = 0; r < 7; r++) for (let c = 0; c < 6; c++) {
    P.roundRect(ctx, c * 112 + (r % 2 ? -40 : 8), 12 + r * 56, 100, 46, 6, null, 'rgba(140,170,220,0.14)', 3);
  }
  P.wash(ctx, 0, 404, SCENE_W, 76, '#2c3f66', '#1a2947');
  P.bubbles(ctx, 14, 91, 'rgba(190,220,255,0.35)');

  // jellyfish lamp (difference: its colour)
  const jelly = on.has('jelly') ? ['#7fd1c0', '#4fae9c'] : ['#f2a0b5', '#e86a92'];
  ctx.beginPath(); ctx.arc(110, 92, 42, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = jelly[0]; ctx.fill();
  P.ellipse(ctx, 110, 92, 42, 11, jelly[1]);
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(110 + i * 16, 98);
    ctx.bezierCurveTo(110 + i * 16 - 12, 126, 110 + i * 16 + 12, 140, 110 + i * 16 - 4, 168);
    ctx.strokeStyle = jelly[1]; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.stroke();
  }
  P.circle(ctx, 96, 76, 4.5, '#17303a'); P.circle(ctx, 124, 76, 4.5, '#17303a');
  P.ellipse(ctx, 110, 150, 62, 16, 'rgba(255,220,235,0.13)');

  // hanging key (difference: gone)
  P.line(ctx, 300, 0, 300, 52, '#c9a45c', 4);
  if (!on.has('key')) {
    P.circle(ctx, 300, 68, 17, null, '#f2c14e', 8);
    P.line(ctx, 300, 84, 300, 128, '#f2c14e', 9);
    P.line(ctx, 300, 112, 320, 112, '#f2c14e', 8);
    P.line(ctx, 300, 128, 324, 128, '#f2c14e', 8);
  } else {
    P.circle(ctx, 300, 58, 6, '#c9a45c');
  }

  // framed rare stamp (difference: colour and motif)
  P.roundRect(ctx, 452, 34, 96, 110, 7, '#8a6d3b');
  P.roundRect(ctx, 461, 43, 78, 92, 4, on.has('rare-stamp') ? '#2a9d8f' : '#7c5cbf');
  P.roundRect(ctx, 469, 51, 62, 58, 3, '#fdf6e0');
  if (on.has('rare-stamp')) P.heart(ctx, 500, 80, 19, '#e63946');
  else P.star(ctx, 500, 80, 21, '#f2c14e');
  P.text(ctx, on.has('rare-stamp') ? '1 PEARL' : '9 PEARLS', 500, 123, 14, '#fdf6e0');

  // the great round vault door (difference: gem colour)
  P.circle(ctx, 320, 238, 118, '#3d5478', '#c9a45c', 10);
  P.circle(ctx, 320, 238, 96, '#2c4062', '#8fb0d8', 4);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    P.circle(ctx, 320 + Math.cos(a) * 107, 238 + Math.sin(a) * 107, 6, '#c9a45c');
    P.line(ctx, 320 + Math.cos(a) * 62, 238 + Math.sin(a) * 62, 320 + Math.cos(a) * 92, 238 + Math.sin(a) * 92, 'rgba(160,190,230,0.35)', 5);
  }
  P.circle(ctx, 320, 238, 54, '#22355e', '#c9a45c', 6);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + 0.4;
    P.line(ctx, 320, 238, 320 + Math.cos(a) * 50, 238 + Math.sin(a) * 50, '#c9a45c', 9);
    P.circle(ctx, 320 + Math.cos(a) * 50, 238 + Math.sin(a) * 50, 9, '#f2c14e');
  }
  P.poly(ctx, [[320, 196], [344, 228], [320, 282], [296, 228]], on.has('vault-gem') ? '#e63946' : '#2ec4b6');
  P.poly(ctx, [[320, 196], [332, 228], [320, 282], [308, 228]], 'rgba(255,255,255,0.35)');

  // guard octopus (difference: cap colour)
  P.octopus(ctx, 130, 262, 46, '#7c9fd4', 'rgba(220,235,255,0.55)');
  const cap = on.has('guard-cap') ? '#c9503c' : '#2a5d8a';
  ctx.beginPath(); ctx.arc(130, 238, 47, Math.PI * 1.02, Math.PI * 1.98); ctx.closePath();
  ctx.fillStyle = cap; ctx.fill();
  P.ellipse(ctx, 130, 240, 58, 10, cap);
  P.star(ctx, 130, 216, 11, '#f2c14e');
  P.line(ctx, 186, 300, 186, 392, '#c9a45c', 7);
  P.poly(ctx, [[186, 268], [172, 302], [200, 302]], '#f2c14e');

  // jar on a shelf (difference: fish becomes a starfish)
  P.rect(ctx, 448, 316, 128, 12, '#6d4c2f');
  P.roundRect(ctx, 466, 208, 68, 108, 16, 'rgba(170,220,240,0.28)', '#a8d4ea', 4);
  P.rect(ctx, 478, 192, 44, 18, '#8a6d3b');
  if (on.has('jar')) P.starfish(ctx, 500, 262, 27, '#f2994a', '#fff3e0');
  else P.fish(ctx, 500, 262, 24, '#ffd166', '#e0a83c', 1);
  P.bubbles(ctx, 4, 123, 'rgba(255,255,255,0.6)');
  P.envelope(ctx, 552, 292, 44, 28, '#fdf6e0', '#7c5cbf');

  // angler fish with a lantern lure (difference: lure colour)
  P.ellipse(ctx, 548, 392, 52, 34, '#3d5a80');
  P.poly(ctx, [[500, 392], [466, 362], [470, 422]], '#2c4062');
  P.circle(ctx, 572, 382, 7, '#ffffff'); P.circle(ctx, 574, 383, 3.6, '#17303a');
  ctx.beginPath(); ctx.arc(566, 402, 20, 0.1 * Math.PI, 0.75 * Math.PI);
  ctx.strokeStyle = '#101d38'; ctx.lineWidth = 4; ctx.stroke();
  for (let i = 0; i < 4; i++) P.poly(ctx, [[552 + i * 11, 414], [557 + i * 11, 402], [562 + i * 11, 414]], '#fdf6e0');
  ctx.beginPath();
  ctx.moveTo(548, 362);
  ctx.bezierCurveTo(566, 330, 590, 336, 590, 356);
  ctx.strokeStyle = '#8fb0d8'; ctx.lineWidth = 5; ctx.stroke();
  P.ellipse(ctx, 590, 362, 34, 34, on.has('lure') ? 'rgba(127,176,105,0.20)' : 'rgba(255,209,102,0.22)');
  P.circle(ctx, 590, 362, 15, on.has('lure') ? '#7fb069' : '#ffd166');

  // crystal cluster (difference: colour)
  const crystal = on.has('crystal') ? '#2ec4b6' : '#b388c7';
  const crystalDark = on.has('crystal') ? '#1d8f84' : '#8e6aa8';
  P.poly(ctx, [[64, 442], [90, 372], [116, 442]], crystal);
  P.poly(ctx, [[90, 372], [90, 442], [116, 442]], crystalDark);
  P.poly(ctx, [[30, 442], [48, 398], [70, 442]], crystalDark);
  P.poly(ctx, [[112, 442], [132, 404], [150, 442]], crystal);
  P.star(ctx, 90, 392, 7, '#ffffff');

  // treasure chest of stamps (difference: springs open)
  if (on.has('chest')) {
    P.roundRect(ctx, 244, 398, 112, 52, 6, '#7a4a2a', '#4a2c16', 4);
    ctx.save();
    ctx.translate(244, 398); ctx.rotate(-0.62);
    P.roundRect(ctx, 0, -34, 112, 36, 12, '#8a5a34', '#4a2c16', 4);
    ctx.restore();
    P.ellipse(ctx, 300, 398, 50, 14, '#ffd166');
    P.circle(ctx, 272, 390, 10, '#f2c14e'); P.circle(ctx, 300, 384, 12, '#ffe3a3'); P.circle(ctx, 328, 390, 10, '#f2c14e');
    P.star(ctx, 300, 362, 9, '#ffe9a8'); P.star(ctx, 262, 376, 7, '#ffe9a8'); P.star(ctx, 340, 374, 7, '#ffe9a8');
    P.roundRect(ctx, 288, 412, 24, 28, 4, '#f2c14e', '#8a6d3b', 3);
  } else {
    P.roundRect(ctx, 244, 398, 112, 52, 6, '#7a4a2a', '#4a2c16', 4);
    ctx.beginPath(); ctx.arc(300, 400, 56, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = '#8a5a34'; ctx.fill();
    P.rect(ctx, 244, 396, 112, 9, '#4a2c16');
    P.rect(ctx, 264, 352, 13, 98, '#c9a45c');
    P.rect(ctx, 323, 352, 13, 98, '#c9a45c');
    P.roundRect(ctx, 288, 398, 24, 30, 4, '#f2c14e', '#8a6d3b', 3);
    P.circle(ctx, 300, 410, 5, '#4a2c16');
  }

  // mosaic star in the floor (difference: colour)
  P.circle(ctx, 470, 414, 40, '#1a2947', '#c9a45c', 4);
  P.star(ctx, 470, 414, 30, on.has('mosaic') ? '#e86a92' : '#f2c14e', 8);
  P.circle(ctx, 470, 414, 9, '#22355e');
  P.shell(ctx, 196, 446, 16, '#f4c6a5');
  P.envelope(ctx, 408, 452, 46, 27, '#fdf6e0', '#2a9d8f');
}

const SCENES = [
  {
    id: 'sorting-hall',
    title: 'The Sorting Hall',
    subtitle: 'Delivery one · the clerk is watching',
    seconds: 165,
    paint: paintSortingHall,
    differences: [
      diff('clock', 90, 85, 'The tide clock shows a different time'),
      diff('porthole-fish', 300, 82, 'The fish in the middle porthole has swum away'),
      diff('stamp', 500, 85, 'The framed stamp changed colour and picture'),
      diff('lamp', 585, 205, 'The hanging lamp shade changed colour'),
      diff('bow-tie', 205, 265, "The clerk's bow tie changed colour"),
      diff('letter-stack', 385, 270, 'The stack of letters got shorter'),
      diff('bell', 505, 335, 'The service bell became a letter'),
      diff('parcel-ribbon', 594, 352, 'The parcel ribbon changed colour'),
      diff('rug-star', 110, 425, 'The starfish on the rug changed colour'),
      diff('coral', 300, 390, 'The potted coral changed colour'),
    ],
  },
  {
    id: 'coral-garden',
    title: 'The Coral Postbox Garden',
    subtitle: 'Delivery two · last post at high tide',
    seconds: 180,
    paint: paintPostboxGarden,
    differences: [
      diff('school', 110, 90, 'The school of fish changed colour'),
      diff('big-bubble', 505, 85, 'A giant bubble appeared, carrying a letter'),
      diff('signpost', 585, 230, 'The POST signpost arrow flipped round'),
      diff('turtle-star', 285, 176, "The star on the turtle postie's shell is gone"),
      diff('anemone-heart', 455, 262, 'The anemone heart changed colour'),
      diff('flag', 404, 330, 'The postbox collection flag dropped down'),
      diff('seaweed-flowers', 84, 310, 'The flowers on the seaweed are gone'),
      diff('sand-star', 180, 415, 'The starfish on the sand changed colour'),
      diff('crab', 430, 410, 'The crab with the letter has scuttled off'),
      diff('clam', 575, 405, 'The clam shell opened to show a pearl'),
    ],
  },
  {
    id: 'delivery-dock',
    title: 'The Delivery Dock',
    subtitle: 'Delivery three · the mail submarine sails at dawn',
    seconds: 195,
    paint: paintDeliveryDock,
    differences: [
      diff('sun-cloud', 110, 85, 'A cloud crossed in front of the sun'),
      diff('gull', 320, 72, 'One of the gulls has flown away'),
      diff('beacon', 545, 118, 'The beacon lamp changed colour'),
      diff('sub-flag', 322, 163, "The submarine's flag changed colour"),
      diff('window', 360, 270, 'A passenger replaced the fish at the window'),
      diff('crane-ribbon', 560, 250, 'The crane parcel ribbon changed colour'),
      diff('pier-number', 90, 340, 'The pier number changed from 6 to 9'),
      diff('crate-stamp', 250, 387, 'The stamp on the crate changed'),
      diff('barrel', 420, 395, 'The stripe on the barrel changed colour'),
      diff('buoy', 570, 405, 'The buoy has been repainted'),
    ],
  },
  {
    id: 'stamp-vault',
    title: 'The Stamp Vault',
    subtitle: 'Delivery four · mind the guard',
    seconds: 210,
    paint: paintStampVault,
    differences: [
      diff('jelly', 110, 92, 'The jellyfish lamp changed colour'),
      diff('key', 300, 92, 'The hanging key is gone'),
      diff('rare-stamp', 500, 88, 'The rare framed stamp changed'),
      diff('vault-gem', 320, 232, 'The gem in the vault door changed colour'),
      diff('guard-cap', 130, 228, "The guard's cap changed colour"),
      diff('jar', 500, 256, 'The fish in the jar became a starfish'),
      diff('lure', 590, 362, "The angler fish's lantern changed colour"),
      diff('crystal', 90, 408, 'The crystal cluster changed colour'),
      diff('chest', 300, 405, 'The stamp chest sprang open'),
      diff('mosaic', 470, 414, 'The mosaic star in the floor changed colour'),
    ],
  },
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SCENES, SCENE_W, SCENE_H, HIT_R };
}
