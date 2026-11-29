// Guess the Pokémon: one animated 1080x1920 video.
//
// The page traces the Pokémon's sprite itself (no outline files to keep in
// sync), then draws its outline over and over, each pass with more points:
// a soft blob at 8 points, lumpier at 16, closer at 32, ... until the true
// silhouette at 512. Each new pass traces over the last one, which fades.
// Then a countdown and the reveal.
//
// Everything is a function of time, `render(t)`, so the same page plays
// live on the site and renders frame by frame to MP4 (scripts/export-video.mjs).

const CFG = window.GUESS;
const W = 1080, H = 1920;

// How many points each pass has.
const POINTS = CFG.points ?? [8, 16, 32, 64, 128, 512];

// Timeline in seconds. The passes share whatever the video's length leaves
// after the countdown and reveal (7.4s): each draws for 80% of its slot.
const DURATION = CFG.duration ?? 60;
const START = 0.3, STEP = (DURATION - 7.4 - START) / POINTS.length, DRAW = STEP * 0.8;
const passTime = (i) => [START + i * STEP, START + i * STEP + DRAW];
// The countdown and reveal are pinned to the end, so the video is exactly
// DURATION long.
const TL = {
  count: [DURATION - 7.0, DURATION - 4.0],
  reveal: [DURATION - 4.0, DURATION - 3.2],
  end: DURATION,
};

// The drawing area (inside TikTok's safe box).
const BOX = { x: 108, y: 470, w: 756, h: 760 };

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const prog = (t, [a, b]) => clamp((t - a) / (b - a));
const ease = (p) => (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2);
const easeOut = (p) => 1 - (1 - p) ** 3;

// ---------- tracing ----------

function loadImage(src) {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = rej;
    img.src = src;
  });
}

// Label connected regions of `mask` (4-connectivity). Returns labels and sizes.
function label(mask, w, h) {
  const lab = new Int32Array(w * h).fill(-1);
  const sizes = [];
  const touchesEdge = [];
  const stack = [];
  for (let i = 0; i < w * h; i++) {
    if (!mask[i] || lab[i] !== -1) continue;
    const id = sizes.length;
    let n = 0, edge = false;
    lab[i] = id; stack.push(i);
    while (stack.length) {
      const p = stack.pop(); n++;
      const x = p % w, y = (p / w) | 0;
      if (x === 0 || y === 0 || x === w - 1 || y === h - 1) edge = true;
      if (x > 0 && mask[p - 1] && lab[p - 1] === -1) { lab[p - 1] = id; stack.push(p - 1); }
      if (x < w - 1 && mask[p + 1] && lab[p + 1] === -1) { lab[p + 1] = id; stack.push(p + 1); }
      if (y > 0 && mask[p - w] && lab[p - w] === -1) { lab[p - w] = id; stack.push(p - w); }
      if (y < h - 1 && mask[p + w] && lab[p + w] === -1) { lab[p + w] = id; stack.push(p + w); }
    }
    sizes.push(n); touchesEdge.push(edge);
  }
  return { lab, sizes, touchesEdge };
}

// Marching-squares walk around the region where inside(x, y) is true,
// starting from its first pixel in scan order. Returns corner points.
function trace(inside, start) {
  const s = (x, y) => (inside(x - 1, y - 1) ? 1 : 0) | (inside(x, y - 1) ? 2 : 0) | (inside(x - 1, y) ? 4 : 0) | (inside(x, y) ? 8 : 0);
  let [x, y] = start;
  const sx = x, sy = y;
  const pts = [];
  let dx = 0, dy = 0, pdx = 0, pdy = 0;
  let guard = 0;
  do {
    const st = s(x, y);
    switch (st) {
      case 1: case 5: case 13: dx = 0; dy = -1; break;
      case 8: case 10: case 11: dx = 0; dy = 1; break;
      case 4: case 12: case 14: dx = -1; dy = 0; break;
      case 2: case 3: case 7: dx = 1; dy = 0; break;
      case 6: if (pdx === 0 && pdy === -1) { dx = -1; dy = 0; } else { dx = 1; dy = 0; } break;
      case 9: if (pdx === 1 && pdy === 0) { dx = 0; dy = -1; } else { dx = 0; dy = 1; } break;
      default: return pts;
    }
    if (dx !== pdx || dy !== pdy) pts.push([x, y]);
    x += dx; y += dy; pdx = dx; pdy = dy;
  } while ((x !== sx || y !== sy) && ++guard < 1e6);
  return pts;
}

// Densify to ~1px steps, then a moving average to take off the pixel stairs.
function smooth(pts, win) {
  const dense = [];
  for (let i = 0; i < pts.length; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length];
    const n = Math.max(1, Math.round(Math.hypot(bx - ax, by - ay)));
    for (let k = 0; k < n; k++) dense.push([ax + ((bx - ax) * k) / n, ay + ((by - ay) * k) / n]);
  }
  const out = [];
  const n = dense.length;
  for (let i = 0; i < n; i++) {
    let sx = 0, sy = 0;
    for (let k = -win; k <= win; k++) { const p = dense[(i + k + n) % n]; sx += p[0]; sy += p[1]; }
    out.push([sx / (2 * win + 1), sy / (2 * win + 1)]);
  }
  return out;
}

function rdp(pts, eps) {
  if (pts.length < 3) return pts;
  const [ax, ay] = pts[0], [bx, by] = pts[pts.length - 1];
  const len = Math.hypot(bx - ax, by - ay) || 1;
  let max = 0, idx = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i];
    const d = Math.abs((by - ay) * px - (bx - ax) * py + bx * ay - by * ax) / len;
    if (d > max) { max = d; idx = i; }
  }
  if (max <= eps) return [pts[0], pts[pts.length - 1]];
  return [...rdp(pts.slice(0, idx + 1), eps).slice(0, -1), ...rdp(pts.slice(idx), eps)];
}

// Closed-loop simplify: split at the point farthest from the start.
function simplifyLoop(pts, eps) {
  let far = 0, fd = 0;
  for (let i = 0; i < pts.length; i++) {
    const d = Math.hypot(pts[i][0] - pts[0][0], pts[i][1] - pts[0][1]);
    if (d > fd) { fd = d; far = i; }
  }
  const a = rdp(pts.slice(0, far + 1), eps);
  const b = rdp([...pts.slice(far), pts[0]], eps);
  return [...a.slice(0, -1), ...b.slice(0, -1)];
}

function chaikin(pts, iters) {
  for (let it = 0; it < iters; it++) {
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length];
      out.push([0.75 * ax + 0.25 * bx, 0.75 * ay + 0.25 * by], [0.25 * ax + 0.75 * bx, 0.25 * ay + 0.75 * by]);
    }
    pts = out;
  }
  return pts;
}

// Grow a mask by r pixels (box dilation), used to melt small notches out of the rough shape.
function dilate(mask, w, h, r) {
  // Separable box max: a pixel is set if any set pixel lies within r along
  // the row, then along the column (sliding-window counts).
  const pass = (src, len, lines, at) => {
    const out = new Uint8Array(w * h);
    for (let l = 0; l < lines; l++) {
      let count = 0;
      for (let k = 0; k < Math.min(r, len); k++) count += src[at(l, k)];
      for (let k = 0; k < len; k++) {
        if (k + r < len) count += src[at(l, k + r)];
        if (k - r - 1 >= 0) count -= src[at(l, k - r - 1)];
        if (count > 0) out[at(l, k)] = 1;
      }
    }
    return out;
  };
  const rows = pass(mask, w, h, (y, x) => y * w + x);
  return pass(rows, h, w, (x, y) => y * w + x);
}

function loops(mask, w, h, { minFrac, holes }) {
  const { lab, sizes, touchesEdge } = label(mask, w, h);
  const total = sizes.reduce((a, b) => a + b, 0);
  const firstPixel = (labs, id) => { for (let i = 0; i < w * h; i++) if (labs[i] === id) return [i % w, (i / w) | 0]; };
  const out = [];
  sizes.forEach((n, id) => {
    if (n < total * minFrac) return;
    const inside = (x, y) => x >= 0 && y >= 0 && x < w && y < h && lab[y * w + x] === id;
    out.push({ pts: trace(inside, firstPixel(lab, id)), area: n });
  });
  if (holes) {
    const inv = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) inv[i] = mask[i] ? 0 : 1;
    const bg = label(inv, w, h);
    bg.sizes.forEach((n, id) => {
      if (bg.touchesEdge[id] || n < total * minFrac * 0.4) return;
      const inside = (x, y) => x >= 0 && y >= 0 && x < w && y < h && bg.lab[y * w + x] === id;
      out.push({ pts: trace(inside, firstPixel(bg.lab, id)), area: n, hole: true });
    });
  }
  return out.sort((a, b) => (a.hole - b.hole) || b.area - a.area);
}

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));

// ---------- drawing ----------

function withLengths(paths) {
  let total = 0;
  const out = paths.map((pts) => {
    const cum = [0];
    for (let i = 1; i <= pts.length; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i % pts.length];
      cum.push(cum[i - 1] + Math.hypot(bx - ax, by - ay));
    }
    total += cum[cum.length - 1];
    return { pts, cum };
  });
  return { paths: out, total };
}

// Stroke `frac` of all paths, in order, with a neon glow. Returns the pen tip.
function strokeUpTo(ctx, set, frac, { color, width, alpha = 1 }) {
  let budget = set.total * frac;
  let tip = null;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath();
  for (const { pts, cum } of set.paths) {
    if (budget <= 0) break;
    const len = cum[cum.length - 1];
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i <= pts.length; i++) {
      const p = pts[i % pts.length];
      if (cum[i] <= budget) { ctx.lineTo(p[0], p[1]); continue; }
      const q = pts[i - 1], f = (budget - cum[i - 1]) / (cum[i] - cum[i - 1]);
      tip = [q[0] + (p[0] - q[0]) * f, q[1] + (p[1] - q[1]) * f];
      ctx.lineTo(tip[0], tip[1]);
      break;
    }
    budget -= len;
  }
  ctx.strokeStyle = color; ctx.shadowColor = color;
  ctx.lineWidth = width * 2.2; ctx.shadowBlur = 34; ctx.globalAlpha = alpha * 0.55; ctx.stroke();
  ctx.lineWidth = width; ctx.shadowBlur = 14; ctx.globalAlpha = alpha; ctx.stroke();
  ctx.strokeStyle = '#ffffff'; ctx.shadowBlur = 0; ctx.lineWidth = width * 0.38; ctx.globalAlpha = alpha * 0.85; ctx.stroke();
  ctx.restore();
  return tip;
}

function penTip(ctx, tip, color) {
  if (!tip) return;
  ctx.save();
  const g = ctx.createRadialGradient(tip[0], tip[1], 0, tip[0], tip[1], 26);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(tip[0], tip[1], 26, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// ---------- setup ----------

const $ = (s) => document.querySelector(s);
let S; // everything computed once

// Evenly spaced points along a closed loop.
function resample(pts, k) {
  const cum = [0];
  for (let i = 1; i <= pts.length; i++) {
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i % pts.length];
    cum.push(cum[i - 1] + Math.hypot(bx - ax, by - ay));
  }
  const total = cum[cum.length - 1], out = [];
  let j = 1;
  for (let n = 0; n < k; n++) {
    const d = (total * n) / k;
    while (cum[j] < d) j++;
    const f = (d - cum[j - 1]) / (cum[j] - cum[j - 1] || 1);
    const [ax, ay] = pts[j - 1], [bx, by] = pts[j % pts.length];
    out.push([ax + (bx - ax) * f, ay + (by - ay) * f]);
  }
  return out;
}

const perimeter = (pts) => pts.reduce((s, p, i) => {
  const q = pts[(i + 1) % pts.length];
  return s + Math.hypot(q[0] - p[0], q[1] - p[1]);
}, 0);

// How far a pass at `n` points closes the silhouette's gaps.
const closing = (dw, n) => Math.round(dw * 0.06 * Math.sqrt(8 / n));

// One pass at `n` points. Fewer points: the silhouette's gaps are closed
// first (a wider closing for coarser passes) and the polygon is rounded off
// into a blob. At the top level it's the true outline, holes and all.
function pass(mask, w, h, n, dw, toScreen) {
  const exact = n >= 512;
  const r = exact ? 0 : closing(dw, n);
  const inv = (m) => m.map((v) => 1 - v);
  const m = r ? inv(dilate(inv(dilate(mask, w, h, r)), w, h, r)) : mask;
  const found = loops(m, w, h, { minFrac: n >= 128 ? 0.002 : n >= 32 ? 0.01 : 0.04, holes: exact })
    .map(({ pts }) => smooth(pts, 2));
  const total = found.reduce((s, l) => s + perimeter(l), 0);
  return found
    .map((l) => ({ l, k: Math.round((n * perimeter(l)) / total) }))
    .filter(({ k }) => k >= 4)
    .map(({ l, k }) => {
      const pts = resample(l, k);
      return toScreen(exact ? pts : chaikin(pts, 3));
    });
}

function setup() {
  return loadImage(CFG.sprite).then((img) => {
    // Fit the sprite into the box.
    const sc = Math.min(BOX.w / img.width, BOX.h / img.height);
    const dw = Math.round(img.width * sc), dh = Math.round(img.height * sc);
    const ox = BOX.x + (BOX.w - dw) / 2, oy = BOX.y + (BOX.h - dh) / 2;

    // Work at display size; pad so the widest closing never hits the edge.
    const pad = closing(dw, Math.min(...POINTS)) + 8, w = dw + pad * 2, h = dh + pad * 2;
    const cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    const cx = cv.getContext('2d', { willReadFrequently: true });
    cx.drawImage(img, pad, pad, dw, dh);
    const { data } = cx.getImageData(0, 0, w, h);
    const mask = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) mask[i] = data[i * 4 + 3] > 110 ? 1 : 0;
    const toScreen = (pts) => pts.map(([x, y]) => [ox - pad + x, oy - pad + y]);

    const passes = POINTS.map((n) => withLengths(pass(mask, w, h, n, dw, toScreen)));
    S = { img, ox, oy, dw, dh, passes, ctx: $('#draw').getContext('2d') };
    window.READY = true;
  });
}

// ---------- one frame ----------

function render(t) {
  const { ctx } = S;
  const color = CFG.color;
  ctx.clearRect(0, 0, W, H);
  const pRev = prog(t, TL.reveal);
  const revealed = t >= TL.reveal[0];

  // Reveal: the art fades in under the last outline.
  if (revealed) {
    ctx.save();
    const e = easeOut(pRev);
    ctx.globalAlpha = e;
    const s = 0.94 + 0.06 * e;
    const cx = S.ox + S.dw / 2, cy = S.oy + S.dh / 2;
    ctx.translate(cx, cy); ctx.scale(s, s); ctx.translate(-cx, -cy);
    ctx.shadowColor = color; ctx.shadowBlur = 60;
    ctx.drawImage(S.img, S.ox, S.oy, S.dw, S.dh);
    ctx.restore();
  }

  // The pass being drawn now, and the one before it fading out underneath.
  let cur = -1;
  POINTS.forEach((_, i) => { if (t >= passTime(i)[0]) cur = i; });
  if (cur > 0) {
    const fade = 1 - prog(t, passTime(cur));
    if (fade > 0.01) strokeUpTo(ctx, S.passes[cur - 1], 1, { color, width: 5, alpha: 0.35 * fade });
  }
  let pct = 0;
  if (cur >= 0) {
    const p = prog(t, passTime(cur));
    pct = p;
    const last = cur === POINTS.length - 1;
    const alpha = revealed ? 1 - 0.75 * easeOut(pRev) : 1;
    const tip = strokeUpTo(ctx, S.passes[cur], ease(p), { color, width: last ? 5 : 6.5, alpha });
    if (p < 1) penTip(ctx, tip, color);
  }

  // White flash on the reveal.
  if (revealed && pRev < 1) {
    ctx.save();
    ctx.globalAlpha = 0.55 * (1 - pRev) ** 2;
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  hud(t, cur, pct, revealed);
}

// ---------- text around the drawing ----------

function hud(t, cur, pct, revealed) {
  $('#points').textContent = cur >= 0 ? POINTS[cur] : 0;
  $('#pct').textContent = `${(ease(pct) * 100).toFixed(1)}%`;
  $('#pass').textContent = `PASS ${Math.max(1, cur + 1)} OF ${POINTS.length}`;
  const counting = t >= TL.count[0] && !revealed;
  document.body.classList.toggle('counting', counting);
  document.body.classList.toggle('revealed', revealed);
  // Every frame sets these, so jumping back in time (a loop, or the
  // exporter rendering stills first) never leaves the answer showing.
  $('#count').style.opacity = '0';
  $('#answer').style.opacity = '0';
  $('#after').style.opacity = '0';
  if (counting) {
    const f = prog(t, TL.count) * 3;
    $('#count').textContent = Math.max(1, 3 - Math.floor(f));
    $('#count').style.transform = `scale(${1.25 - 0.25 * easeOut(Math.min(1, (f % 1) * 3))})`;
    $('#count').style.opacity = String(1 - Math.max(0, (f % 1) - 0.8) * 5);
  }
  if (revealed) {
    const e = easeOut(clamp((t - TL.reveal[0] - 0.2) / 0.6));
    $('#answer').style.opacity = String(e);
    $('#answer').style.transform = `translateY(${(1 - e) * 30}px) scale(${0.9 + 0.1 * e})`;
    $('#after').style.opacity = String(easeOut(clamp((t - TL.reveal[0] - 1.1) / 0.6)));
  }
}

// ---------- live playback (site) ----------

function play() {
  let t0 = performance.now();
  const tick = (now) => {
    let t = (now - t0) / 1000;
    if (t > TL.end) { t0 = now; t = 0; }
    render(t);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// For the exporter: when each pass is fully drawn.
TL.passes = POINTS.map((_, i) => passTime(i)[1]);

window.Guess = { setup, render, play, TL };
