// paint-kit.js — small deterministic drawing helpers shared by every scene.
// All coordinates are in the 640 x 480 scene space. Nothing here uses
// randomness, images, fonts from outside, or the network: every picture is
// painted from code, the same way every time.
'use strict';

const Paint = (() => {
  function fill(ctx, colour) { ctx.fillStyle = colour; }
  function stroke(ctx, colour, width) { ctx.strokeStyle = colour; ctx.lineWidth = width || 3; }

  function rect(ctx, x, y, w, h, colour) {
    fill(ctx, colour); ctx.fillRect(x, y, w, h);
  }

  function roundRect(ctx, x, y, w, h, r, colour, lineColour, lineWidth) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    if (colour) { fill(ctx, colour); ctx.fill(); }
    if (lineColour) { stroke(ctx, lineColour, lineWidth || 3); ctx.stroke(); }
  }

  function circle(ctx, x, y, r, colour, lineColour, lineWidth) {
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    if (colour) { fill(ctx, colour); ctx.fill(); }
    if (lineColour) { stroke(ctx, lineColour, lineWidth || 3); ctx.stroke(); }
  }

  function ellipse(ctx, x, y, rx, ry, colour, rotation) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rotation || 0, 0, Math.PI * 2);
    fill(ctx, colour); ctx.fill();
  }

  function line(ctx, x1, y1, x2, y2, colour, width) {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
    stroke(ctx, colour, width || 3); ctx.lineCap = 'round'; ctx.stroke();
  }

  function poly(ctx, points, colour, lineColour, lineWidth) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    if (colour) { fill(ctx, colour); ctx.fill(); }
    if (lineColour) { stroke(ctx, lineColour, lineWidth || 3); ctx.stroke(); }
  }

  function text(ctx, words, x, y, size, colour, align, weight) {
    fill(ctx, colour);
    ctx.font = (weight || '700') + ' ' + size + 'px Georgia, "Times New Roman", serif';
    ctx.textAlign = align || 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(words, x, y);
  }

  // A vertical wash from one colour to another.
  function wash(ctx, x, y, w, h, top, bottom) {
    const g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, top); g.addColorStop(1, bottom);
    fill(ctx, g); ctx.fillRect(x, y, w, h);
  }

  // Fixed "scatter" value in [0,1) from an integer seed — decoration that is
  // identical on every repaint and in both pictures.
  function scatter(seed) {
    let n = (seed * 2654435761) >>> 0;
    n ^= n >> 13; n = (n * 1274126177) >>> 0; n ^= n >> 16;
    return (n >>> 0) / 4294967296;
  }

  function bubbles(ctx, count, seedBase, colour) {
    for (let i = 0; i < count; i++) {
      const x = 14 + scatter(seedBase + i * 3) * 612;
      const y = 14 + scatter(seedBase + i * 3 + 1) * 440;
      const r = 2.5 + scatter(seedBase + i * 3 + 2) * 6;
      circle(ctx, x, y, r, null, colour, 1.6);
      circle(ctx, x - r * 0.35, y - r * 0.35, Math.max(1, r * 0.22), colour);
    }
  }

  function star(ctx, x, y, r, colour, points) {
    const n = points || 5;
    ctx.beginPath();
    for (let i = 0; i < n * 2; i++) {
      const rad = i % 2 === 0 ? r : r * 0.48;
      const a = -Math.PI / 2 + (i * Math.PI) / n;
      const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); fill(ctx, colour); ctx.fill();
  }

  function heart(ctx, x, y, s, colour) {
    ctx.beginPath();
    ctx.moveTo(x, y + s * 0.85);
    ctx.bezierCurveTo(x - s * 1.25, y + s * 0.1, x - s * 0.72, y - s * 0.95, x, y - s * 0.3);
    ctx.bezierCurveTo(x + s * 0.72, y - s * 0.95, x + s * 1.25, y + s * 0.1, x, y + s * 0.85);
    fill(ctx, colour); ctx.fill();
  }

  // A little fish facing right (dir = 1) or left (dir = -1).
  function fish(ctx, x, y, s, body, fin, dir) {
    const d = dir || 1;
    poly(ctx, [[x - d * s * 0.8, y], [x - d * s * 1.45, y - s * 0.55], [x - d * s * 1.45, y + s * 0.55]], fin);
    ellipse(ctx, x, y, s, s * 0.58, body);
    poly(ctx, [[x - d * s * 0.1, y - s * 0.5], [x + d * s * 0.35, y - s * 0.95], [x + d * s * 0.5, y - s * 0.35]], fin);
    circle(ctx, x + d * s * 0.55, y - s * 0.12, Math.max(2, s * 0.13), '#17303a');
    circle(ctx, x + d * s * 0.6, y - s * 0.18, Math.max(1, s * 0.05), '#ffffff');
    ctx.beginPath();
    ctx.arc(x + d * s * 0.25, y, s * 0.42, -0.9, 0.9, d < 0);
    stroke(ctx, fin, 2.4); ctx.stroke();
  }

  // An envelope with a stamp corner and a flap.
  function envelope(ctx, x, y, w, h, paper, stampColour) {
    roundRect(ctx, x - w / 2, y - h / 2, w, h, 4, paper, '#8a6d4b', 2);
    poly(ctx, [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x, y + h * 0.12]], null, '#8a6d4b', 2);
    rect(ctx, x + w / 2 - 15, y - h / 2 + 4, 11, 13, stampColour || '#c9503c');
    line(ctx, x - w / 2 + 8, y + h * 0.22, x + w * 0.08, y + h * 0.22, '#b49b74', 2);
    line(ctx, x - w / 2 + 8, y + h * 0.38, x - w * 0.05, y + h * 0.38, '#b49b74', 2);
  }

  // A seaweed frond swaying from (x, baseY) up to height h.
  function seaweed(ctx, x, baseY, h, colour, lean) {
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.bezierCurveTo(x + lean, baseY - h * 0.35, x - lean, baseY - h * 0.65, x + lean * 0.6, baseY - h);
    stroke(ctx, colour, 9); ctx.lineCap = 'round'; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.bezierCurveTo(x + lean, baseY - h * 0.35, x - lean, baseY - h * 0.65, x + lean * 0.6, baseY - h);
    stroke(ctx, 'rgba(255,255,255,0.25)', 3); ctx.stroke();
  }

  function coralBranch(ctx, x, baseY, h, colour) {
    line(ctx, x, baseY, x, baseY - h, colour, 10);
    line(ctx, x, baseY - h * 0.55, x - h * 0.34, baseY - h * 0.9, colour, 7);
    line(ctx, x, baseY - h * 0.7, x + h * 0.32, baseY - h * 1.02, colour, 7);
    line(ctx, x - h * 0.18, baseY - h * 0.74, x - h * 0.42, baseY - h * 0.98, colour, 5);
    circle(ctx, x, baseY - h, 6, colour);
    circle(ctx, x - h * 0.34, baseY - h * 0.9, 5, colour);
    circle(ctx, x + h * 0.32, baseY - h * 1.02, 5, colour);
  }

  function starfish(ctx, x, y, r, colour, dotColour) {
    star(ctx, x, y, r, colour, 5);
    circle(ctx, x, y, r * 0.16, dotColour);
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
      circle(ctx, x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.1, dotColour);
    }
  }

  function shell(ctx, x, y, r, colour) {
    ctx.beginPath();
    ctx.arc(x, y, r, Math.PI, 0);
    ctx.closePath(); fill(ctx, colour); ctx.fill();
    for (let i = -2; i <= 2; i++) {
      line(ctx, x, y, x + Math.sin(i * 0.5) * r, y - Math.cos(i * 0.5) * r, 'rgba(120,70,40,0.45)', 2);
    }
    ellipse(ctx, x, y, r, r * 0.22, colour);
  }

  // An octopus head with curling tentacles; the clerk/guard body.
  function octopus(ctx, x, y, s, skin, shade) {
    for (let i = -2; i <= 2; i++) {
      const tx = x + i * s * 0.42;
      ctx.beginPath();
      ctx.moveTo(tx, y + s * 0.75);
      ctx.bezierCurveTo(tx - s * 0.3, y + s * 1.25, tx + s * 0.45, y + s * 1.35, tx + (i % 2 ? s * 0.55 : -s * 0.2), y + s * 1.62);
      stroke(ctx, skin, s * 0.34); ctx.lineCap = 'round'; ctx.stroke();
      circle(ctx, tx + (i % 2 ? s * 0.55 : -s * 0.2), y + s * 1.62, s * 0.17, skin);
    }
    ctx.beginPath();
    ctx.arc(x, y, s, Math.PI * 0.95, Math.PI * 2.05);
    ctx.bezierCurveTo(x + s * 0.95, y + s * 0.75, x - s * 0.95, y + s * 0.75, x - s, y);
    fill(ctx, skin); ctx.fill();
    ellipse(ctx, x - s * 0.38, y - s * 0.52, s * 0.3, s * 0.18, shade, -0.5);
    circle(ctx, x - s * 0.36, y + s * 0.02, s * 0.17, '#ffffff');
    circle(ctx, x + s * 0.36, y + s * 0.02, s * 0.17, '#ffffff');
    circle(ctx, x - s * 0.34, y + s * 0.05, s * 0.085, '#17303a');
    circle(ctx, x + s * 0.38, y + s * 0.05, s * 0.085, '#17303a');
    ctx.beginPath(); ctx.arc(x, y + s * 0.34, s * 0.24, 0.15 * Math.PI, 0.85 * Math.PI);
    stroke(ctx, '#7c3a2d', 3.4); ctx.stroke();
    ellipse(ctx, x - s * 0.62, y + s * 0.34, s * 0.17, s * 0.1, 'rgba(244,140,120,0.75)');
    ellipse(ctx, x + s * 0.62, y + s * 0.34, s * 0.17, s * 0.1, 'rgba(244,140,120,0.75)');
  }

  return {
    rect, roundRect, circle, ellipse, line, poly, text, wash, scatter,
    bubbles, star, heart, fish, envelope, seaweed, coralBranch, starfish,
    shell, octopus,
  };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = Paint;
