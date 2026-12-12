// src/components/ghost/GhostBuddy.jsx
import { useEffect, useRef } from "react";

// src/components/ghost/config.ts
var COLORS = {
  page: "#090909",
  backGlow: "120,30,18",
  backGlowMid: "60,17,11",
  backGlowEdge: "9,9,9",
  pattern: "255,150,130",
  dust: "255,160,135",
  shadow: "230,57,34",
  ripple: "255,165,140",
  auraCyan: "255,107,0",
  auraMagenta: "200,30,45",
  auraViolet: "230,57,34",
  edgeCyan: "255,140,60",
  edgeMagenta: "255,50,60",
  bodyTop: "#e63922",
  bodyMid: "#7a1a10",
  bodyBottom: "#a92a18",
  innerMagenta: "255,80,50",
  innerBlue: "230,57,34",
  innerTeal: "255,150,70",
  core: "28,6,4",
  scanline: "#ffd2c8",
  rimTop: "255,180,160",
  rimMid: "255,90,60",
  rimBottom: "255,130,80",
  ringTop: "255,240,236",
  ringMid: "255,190,175",
  ringBottom: "255,160,130",
  ringShadow: "255,120,90",
  hairline: "255,225,218",
  specular: "255,255,255",
  eye: "#fff6f4",
  eyeGlow: "255,205,190",
  sparks: ["255,120,90", "255,170,110", "230,57,34", "255,255,255"],
  z: "255,200,185"
};
var BEHAVIOUR = {
  sleepAfter: 5,
  // still cursor → asleep
  startleSpeed: 1700,
  // cursor speed that startles it, px/s at U 340
  wakeHop: 240,
  // upward kick when it wakes, px/s
  clickHop: 150,
  // … when it's clicked
  startleHop: 200,
  // … when it's startled
  gravity: 1300,
  // px/s² at U 340
  firstBlink: 2,
  blinkGap: [2.2, 2.6],
  // next blink after 2.2 + random × 2.6 s
  blinkLength: 0.16,
  clickSparks: 26,
  startleSparks: 6,
  rippleLife: 1.1,
  zLife: 2.4,
  zRate: 0.7,
  // "z"s per second while asleep
  dustCount: 26
};

// src/components/ghost/math.ts
var TAU = Math.PI * 2;
var clamp = (v, a, b) => Math.max(a, Math.min(b, v));
var lerp = (a, b, t) => a + (b - a) * t;
var sstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
var rgba = (rgb, a) => `rgba(${rgb},${a})`;

// src/components/ghost/eyes.ts
var EN = 72;
function capsuleLine(pts, th) {
  const L = [], R = [], n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1];
    const l = Math.hypot(tx, ty) || 1;
    tx /= l;
    ty /= l;
    L.push([pts[i][0] - ty * th / 2, pts[i][1] + tx * th / 2]);
    R.push([pts[i][0] + ty * th / 2, pts[i][1] - tx * th / 2]);
  }
  const cap = (p, from) => {
    const o = [];
    for (let k = 1; k < 12; k++) {
      const ang = from + k / 12 * Math.PI;
      o.push([p[0] + Math.cos(ang) * th / 2, p[1] + Math.sin(ang) * th / 2]);
    }
    return o;
  };
  const e = pts[n - 1], e2 = pts[n - 2], s0 = pts[0], s1 = pts[1];
  const ae = Math.atan2(e[1] - e2[1], e[0] - e2[0]), as = Math.atan2(s0[1] - s1[1], s0[0] - s1[0]);
  return [...R, ...cap(e, ae - Math.PI / 2), ...L.reverse(), ...cap(s0, as - Math.PI / 2)];
}
function resample(poly, N) {
  let area = 0;
  for (let i2 = 0; i2 < poly.length; i2++) {
    const a = poly[i2], b = poly[(i2 + 1) % poly.length];
    area += a[0] * b[1] - b[0] * a[1];
  }
  if (area < 0) poly = poly.slice().reverse();
  let cx = 0, cy = 0;
  poly.forEach((p) => {
    cx += p[0];
    cy += p[1];
  });
  cx /= poly.length;
  cy /= poly.length;
  let best = 0, bv = -1e9;
  poly.forEach((p, i2) => {
    const v = -(p[1] - cy) - Math.abs(p[0] - cx) * 0.35;
    if (v > bv) {
      bv = v;
      best = i2;
    }
  });
  poly = [...poly.slice(best), ...poly.slice(0, best)];
  const seg = [];
  let tot = 0;
  for (let i2 = 0; i2 < poly.length; i2++) {
    const a = poly[i2], b = poly[(i2 + 1) % poly.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    seg.push(l);
    tot += l;
  }
  const out = [];
  let i = 0, acc = 0;
  for (let k = 0; k < N; k++) {
    const d = k / N * tot;
    while (acc + seg[i] < d) {
      acc += seg[i];
      i++;
    }
    const u = (d - acc) / (seg[i] || 1), a = poly[i], b = poly[(i + 1) % poly.length];
    out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]);
  }
  return out;
}
var curve = (f, n = 16) => [...Array(n)].map((_, i) => f(i / (n - 1)));
function buildEyes(u) {
  const mk = (pts, th) => resample(capsuleLine(pts, th), EN);
  const one = (side) => {
    const k = u * 0.046;
    return {
      pill: mk([[0, -u * 0.055], [0, u * 0.055]], u * 0.072),
      // open: an upright capsule
      closed: mk(curve((t) => [lerp(-u * 0.05, u * 0.05, t), u * 0.012 * Math.sin(t * Math.PI)]), u * 0.026),
      happy: mk(
        curve((t) => {
          const x = lerp(-u * 0.058, u * 0.058, t);
          return [x, u * 0.03 - u * 0.075 * Math.sin(t * Math.PI)];
        }),
        u * 0.034
      ),
      // ^ arch
      press: mk(
        [[side * k, -k], [side * k * 0.4, -k * 0.45], [-side * k * 0.8, 0], [side * k * 0.4, k * 0.45], [side * k, k]],
        u * 0.032
      ),
      // > and <
      surprise: resample(
        curve((t) => [Math.cos(t * Math.PI * 2) * u * 0.058, Math.sin(t * Math.PI * 2) * u * 0.058], 48).slice(0, 47),
        EN
      ),
      // round dot
      sleep: mk(curve((t) => [lerp(-u * 0.05, u * 0.05, t), u * 0.02 + u * 0.024 * Math.sin(t * Math.PI)]), u * 0.024)
    };
  };
  return { [-1]: one(-1), [1]: one(1) };
}
function eyeWeights(W, V, G, dt) {
  const T = {
    happy: G.hover ? 1 : 0,
    press: G.press > 0.4 ? 1 : 0,
    surprise: G.hover ? 0 : clamp(G.surp * 1.6, 0, 1),
    sleep: G.sleep > 0.5 && !G.hover ? 1 : 0,
    closed: G.blink
  };
  const K = { happy: 170, press: 420, surprise: 220, sleep: 60, closed: 900 };
  const n = dt > 0.02 ? Math.ceil(dt / 0.02) : 1, h = dt / n;
  for (let i = 0; i < n; i++)
    for (const k of ["happy", "press", "surprise", "sleep", "closed"]) {
      const kk = K[k], c = 2 * Math.sqrt(kk) * 0.92;
      V[k] += ((T[k] - W[k]) * kk - V[k] * c) * h;
      W[k] += V[k] * h;
    }
}
var cache = null;
function drawEyes(ctx, G, U, EW) {
  if (!cache || cache.u !== U) cache = { u: U, sides: buildEyes(U) };
  const c = Math.cos(G.lean), s = Math.sin(G.lean);
  const fx = G.gx * U * 0.075, fy = G.gy * U * 0.06;
  for (const side of [-1, 1]) {
    const E = cache.sides[side];
    const press = clamp(EW.press, 0, 1.15);
    let rest = 1 - Math.min(1, press);
    const happy = clamp(EW.happy, 0, 1.1) * rest;
    rest *= 1 - Math.min(1, clamp(EW.happy, 0, 1));
    const surprise = clamp(EW.surprise, 0, 1.1) * rest;
    rest *= 1 - Math.min(1, clamp(EW.surprise, 0, 1));
    const sleep = clamp(EW.sleep, 0, 1) * rest;
    rest *= 1 - clamp(EW.sleep, 0, 1);
    const closed = clamp(EW.closed, 0, 1) * rest;
    rest *= 1 - clamp(EW.closed, 0, 1);
    const mix = [
      ["press", press],
      ["happy", happy],
      ["surprise", surprise],
      ["sleep", sleep],
      ["closed", closed],
      ["pill", rest]
    ];
    const pts = [];
    for (let i = 0; i < EN; i++) {
      let x = 0, y = 0;
      for (const [k, w] of mix) {
        const p = E[k][i];
        x += p[0] * w;
        y += p[1] * w;
      }
      pts.push([x, y]);
    }
    const lx = side * U * 0.135 + fx, ly = -U * 0.1 + fy;
    const ex = G.x + lx * c - ly * s, ey = G.y + lx * s + ly * c;
    ctx.save();
    ctx.translate(ex, ey);
    ctx.rotate(G.lean);
    ctx.shadowColor = rgba(COLORS.eyeGlow, 0.95);
    ctx.shadowBlur = U * 0.06;
    ctx.fillStyle = COLORS.eye;
    ctx.beginPath();
    const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const q = m(pts[EN - 1], pts[0]);
    ctx.moveTo(q[0], q[1]);
    for (let i = 0; i < EN; i++) {
      const a = pts[i], b = pts[(i + 1) % EN], mm = m(a, b);
      ctx.quadraticCurveTo(a[0], a[1], mm[0], mm[1]);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

// src/components/ghost/outline.ts
function outline(G, t) {
  const w = 0.43, top = -0.48, sideY = -0.07, hem = 0.42, pts = [];
  const hemWave = (u) => {
    const k = 4;
    const s = Math.sin(u * Math.PI * k + G.phase);
    return 0.065 * (s > 0 ? Math.pow(s, 0.7) : -Math.pow(-s, 1.6) * 0.35);
  };
  for (let i = 0; i <= 40; i++) {
    const a = Math.PI + i / 40 * Math.PI;
    pts.push([Math.cos(a) * w, sideY + Math.sin(a) * (sideY - top)]);
  }
  for (let i = 1; i <= 18; i++) {
    const v = i / 18;
    pts.push([w * (1 + 0.035 * Math.sin(v * Math.PI)), lerp(sideY, hem, v)]);
  }
  for (let i = 1; i <= 60; i++) {
    const u = i / 60;
    const x = lerp(w, -w, u);
    pts.push([x, hem + hemWave(u)]);
  }
  for (let i = 1; i < 18; i++) {
    const v = 1 - i / 18;
    pts.push([-w * (1 + 0.035 * Math.sin(v * Math.PI)), lerp(sideY, hem, v)]);
  }
  const sx = 1 + G.sq * 0.9, sy = 1 - G.sq * 0.75;
  return pts.map(([x, y]) => {
    const f = sstep(-0.15, 0.5, y);
    x += G.trailX * f * f + Math.sin(t * 2.1 + y * 5) * 0.012 * f;
    y += G.trailY * f * 0.5;
    return [x * sx, (y - 0.42) * sy + 0.42];
  });
}
function toScreen(G, U, pts) {
  const c = Math.cos(G.lean), s = Math.sin(G.lean), sc = U * (1 + 0.04 * G.happy);
  return pts.map(([x, y]) => [G.x + (x * c - y * s) * sc, G.y + (x * s + y * c) * sc]);
}
function trace(ctx, p) {
  ctx.beginPath();
  ctx.moveTo((p[0][0] + p[p.length - 1][0]) / 2, (p[0][1] + p[p.length - 1][1]) / 2);
  for (let i = 0; i < p.length; i++) {
    const a = p[i], b = p[(i + 1) % p.length];
    ctx.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
  }
  ctx.closePath();
}
function makePath(p) {
  const P = new Path2D();
  P.moveTo(p[0][0], p[0][1]);
  for (const q of p) P.lineTo(q[0], q[1]);
  P.closePath();
  return P;
}

// src/components/ghost/draw.ts
function buildPattern(view) {
  const { W, H, DPR } = view;
  const pat = document.createElement("canvas");
  pat.width = W * DPR;
  pat.height = H * DPR;
  const g = pat.getContext("2d");
  if (!g) return pat;
  g.scale(DPR, DPR);
  const r = Math.min(W, H) * 0.16;
  g.strokeStyle = rgba(COLORS.pattern, 1);
  g.lineWidth = 1;
  for (let y = -r; y < H + r; y += r * 0.9)
    for (let x = -r + (Math.round(y / (r * 0.9)) % 2 ? r * 0.5 : 0); x < W + r; x += r) {
      g.beginPath();
      g.arc(x, y, r, 0, TAU);
      g.stroke();
    }
  return pat;
}
var rg = (ctx, x, y, r, stops) => {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  for (const [o, c] of stops) g.addColorStop(o, c);
  return g;
};
function star4(ctx, x, y, r, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const rr = i % 2 ? r * 0.3 : r, a = i / 8 * TAU;
    ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
function draw(w) {
  const { ctx, ghost: G, t } = w;
  const { W, H, DPR, U, CX, CY } = w.view;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.fillStyle = COLORS.page;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = rg(ctx, G.x, G.y, Math.max(W, H) * 0.75, [
    [0, rgba(COLORS.backGlow, 0.42 + 0.12 * G.glow)],
    [0.45, rgba(COLORS.backGlowMid, 0.35)],
    [1, rgba(COLORS.backGlowEdge, 0)]
  ]);
  ctx.fillRect(0, 0, W, H);
  if (w.pattern) {
    ctx.save();
    ctx.globalAlpha = 0.035 + 0.02 * G.glow;
    ctx.drawImage(w.pattern, (G.x - CX) * -0.03, (G.y - CY) * -0.03, W, H);
    ctx.restore();
  }
  ctx.globalCompositeOperation = "lighter";
  for (const d of w.dust) {
    const a = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * d.s * 2.6 + d.p));
    const y = ((d.y * H - t * 8 * d.s) % H + H) % H;
    ctx.fillStyle = rgba(COLORS.dust, a * 0.65);
    ctx.beginPath();
    ctx.arc(d.x * W + Math.sin(t * 0.4 + d.p) * 6, y, d.r, 0, TAU);
    ctx.fill();
  }
  ctx.globalCompositeOperation = "source-over";
  const fl = G.y + U * 0.66;
  ctx.save();
  ctx.translate(G.x, fl + G.lift * 0.2);
  ctx.scale(1, 0.14);
  ctx.fillStyle = rg(ctx, 0, 0, U * 0.5, [[0, rgba(COLORS.shadow, 0.22 - 0.1 * G.lift / U)], [1, "rgba(0,0,0,0)"]]);
  ctx.beginPath();
  ctx.arc(0, 0, U * 0.5, 0, TAU);
  ctx.fill();
  ctx.restore();
  for (const r of w.rips) {
    const u = r.t / BEHAVIOUR.rippleLife, rad = (r.big ? U * 0.55 : U * 0.06) + u * U * (r.big ? 0.9 : 0.5);
    ctx.lineWidth = (r.big ? 2 : 1.4) * (1 - u) + 0.4;
    ctx.strokeStyle = rgba(COLORS.ripple, (1 - u) ** 2 * (r.big ? 0.55 : 0.4));
    ctx.beginPath();
    ctx.arc(r.x, r.y, rad, 0, TAU);
    ctx.stroke();
  }
  const loc = outline(G, t), scr = toScreen(G, U, loc);
  w.path = makePath(scr.map((p) => [p[0] * DPR, p[1] * DPR]));
  const ph = G.surp, split = U * (0.018 + 0.05 * ph + 0.02 * G.press);
  const alpha = 1 - 0.45 * ph * (w.reducedMotion ? 0.5 : 0.5 + 0.5 * Math.sin(t * 40));
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.filter = `blur(${U * 0.12}px)`;
  ctx.translate(-split * 1.4, split * 0.5);
  ctx.fillStyle = rgba(COLORS.auraCyan, 0.42 + 0.15 * G.glow);
  trace(ctx, scr);
  ctx.fill();
  ctx.translate(split * 2.8, -split);
  ctx.fillStyle = rgba(COLORS.auraMagenta, 0.36 + 0.15 * G.glow);
  trace(ctx, scr);
  ctx.fill();
  ctx.translate(-split * 1.4, split * 0.5);
  ctx.filter = `blur(${U * 0.2}px)`;
  ctx.fillStyle = rgba(COLORS.auraViolet, 0.38 + 0.2 * G.glow);
  trace(ctx, scr);
  ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.filter = `blur(${U * 0.012}px)`;
  ctx.translate(-split, 0);
  ctx.strokeStyle = rgba(COLORS.edgeCyan, 0.55);
  ctx.lineWidth = U * 0.012;
  trace(ctx, scr);
  ctx.stroke();
  ctx.translate(split * 2, 0);
  ctx.strokeStyle = rgba(COLORS.edgeMagenta, 0.5);
  trace(ctx, scr);
  ctx.stroke();
  ctx.restore();
  ctx.save();
  trace(ctx, scr);
  ctx.clip();
  const top = G.y - U * 0.5, bot = G.y + U * 0.5;
  const lg = ctx.createLinearGradient(G.x - U * 0.4, top, G.x + U * 0.4, bot);
  lg.addColorStop(0, COLORS.bodyTop);
  lg.addColorStop(0.5, COLORS.bodyMid);
  lg.addColorStop(1, COLORS.bodyBottom);
  ctx.fillStyle = lg;
  ctx.fillRect(G.x - U, G.y - U, U * 2, U * 2);
  ctx.globalCompositeOperation = "lighter";
  ctx.fillStyle = rg(ctx, G.x + U * 0.22, G.y + U * 0.25, U * 0.55, [
    [0, rgba(COLORS.innerMagenta, 0.42 + 0.2 * G.glow)],
    [1, "rgba(0,0,0,0)"]
  ]);
  ctx.fillRect(G.x - U, G.y - U, U * 2, U * 2);
  ctx.fillStyle = rg(ctx, G.x - U * 0.26, G.y - U * 0.25, U * 0.55, [
    [0, rgba(COLORS.innerBlue, 0.45 + 0.2 * G.glow)],
    [1, "rgba(0,0,0,0)"]
  ]);
  ctx.fillRect(G.x - U, G.y - U, U * 2, U * 2);
  ctx.fillStyle = rg(ctx, G.x + U * 0.32, G.y - U * 0.1, U * 0.4, [[0, rgba(COLORS.innerTeal, 0.22)], [1, "rgba(0,0,0,0)"]]);
  ctx.fillRect(G.x - U, G.y - U, U * 2, U * 2);
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = rg(ctx, G.x - U * 0.05, G.y - U * 0.02, U * 0.5, [
    [0, rgba(COLORS.core, 0.55)],
    [0.7, rgba(COLORS.core, 0.15)],
    [1, rgba(COLORS.core, 0)]
  ]);
  ctx.fillRect(G.x - U, G.y - U, U * 2, U * 2);
  ctx.globalAlpha = alpha * 0.07;
  ctx.fillStyle = COLORS.scanline;
  const step = Math.max(3, U * 0.012);
  const off = t * U * 0.04 % step;
  for (let y = top - step + off; y < bot + U * 0.2; y += step) ctx.fillRect(G.x - U, y, U * 2, Math.max(1, step * 0.35));
  ctx.globalAlpha = alpha;
  ctx.globalCompositeOperation = "lighter";
  ctx.filter = `blur(${U * 0.05}px)`;
  ctx.lineWidth = U * 0.12;
  const eg = ctx.createLinearGradient(G.x - U * 0.4, top, G.x + U * 0.4, bot);
  eg.addColorStop(0, rgba(COLORS.rimTop, 0.65));
  eg.addColorStop(0.5, rgba(COLORS.rimMid, 0.25));
  eg.addColorStop(1, rgba(COLORS.rimBottom, 0.55));
  ctx.strokeStyle = eg;
  trace(ctx, scr);
  ctx.stroke();
  ctx.filter = "none";
  ctx.globalCompositeOperation = "source-over";
  ctx.restore();
  const inset = toScreen(G, U, loc.map(([x, y]) => [x * 0.9, (y + 0.03) * 0.9]));
  const rgd = ctx.createLinearGradient(G.x - U * 0.4, top, G.x + U * 0.35, bot);
  rgd.addColorStop(0, rgba(COLORS.ringTop, 0.85));
  rgd.addColorStop(0.55, rgba(COLORS.ringMid, 0.25));
  rgd.addColorStop(1, rgba(COLORS.ringBottom, 0.55));
  ctx.save();
  ctx.shadowColor = rgba(COLORS.ringShadow, 0.8);
  ctx.shadowBlur = U * 0.05;
  ctx.strokeStyle = rgd;
  ctx.lineWidth = U * 0.022;
  trace(ctx, inset);
  ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = rgba(COLORS.hairline, 0.28);
  ctx.lineWidth = 1.2;
  trace(ctx, scr);
  ctx.stroke();
  ctx.save();
  ctx.translate(G.x, G.y);
  ctx.rotate(G.lean);
  ctx.globalCompositeOperation = "lighter";
  ctx.strokeStyle = rgba(COLORS.specular, 0.55);
  ctx.lineWidth = U * 0.022;
  ctx.lineCap = "round";
  ctx.filter = `blur(${U * 6e-3}px)`;
  ctx.beginPath();
  ctx.arc(-U * 0.02, -U * 0.08, U * 0.31, Math.PI * 1.12, Math.PI * 1.36);
  ctx.stroke();
  ctx.filter = "none";
  ctx.restore();
  drawEyes(ctx, G, U, w.eyeW);
  ctx.restore();
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (const p of w.parts) {
    const u = p.t / p.life, a = (1 - u) ** 1.4;
    ctx.fillStyle = rgba(p.c, a);
    ctx.shadowColor = rgba(p.c, a);
    ctx.shadowBlur = 10;
    if (p.star) star4(ctx, p.x, p.y, p.s * (1 - u * 0.3), p.rot);
    else {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.s * 0.35, 0, TAU);
      ctx.fill();
    }
  }
  ctx.shadowBlur = 0;
  for (const z of w.zz) {
    const u = z.t / BEHAVIOUR.zLife;
    ctx.fillStyle = rgba(COLORS.z, Math.sin(u * Math.PI) * 0.8);
    ctx.font = `600 ${U * (0.07 + u * 0.05)}px system-ui,sans-serif`;
    ctx.fillText("z", z.x + Math.sin(z.t * 2) * U * 0.04 + u * U * 0.12, z.y - u * U * 0.35);
  }
  ctx.restore();
}

// src/components/ghost/update.ts
function burst(w, x, y, n) {
  const U = w.view.U, cols = COLORS.sparks;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * TAU, v = (160 + Math.random() * 420) * U / 340;
    w.parts.push({
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v - 60,
      t: 0,
      life: 0.6 + Math.random() * 0.6,
      s: (2 + Math.random() * 5) * U / 340,
      c: cols[i % 4],
      rot: Math.random() * TAU,
      vr: (Math.random() - 0.5) * 8,
      star: Math.random() < 0.55
    });
  }
}
function update(w, dt) {
  const { ctx, pointer: M, ghost: G } = w;
  const { W, H, DPR, U, CX, CY } = w.view;
  w.t += dt;
  const t = w.t, now = performance.now();
  let tx, ty;
  if (M.present) {
    tx = M.x;
    ty = M.y;
  } else {
    tx = CX + Math.cos(t * 0.4) * W * 0.3;
    ty = CY + Math.sin(t * 0.55) * H * 0.2;
  }
  const sp = dt > 0 ? Math.hypot(M.x - M.px, M.y - M.py) / dt : 0;
  M.spd = lerp(Number.isFinite(M.spd) ? M.spd : 0, M.present && Number.isFinite(sp) ? sp : 0, 0.3);
  M.px = M.x;
  M.py = M.y;
  const idle = (now - M.lastMove) / 1e3, drowsy = idle > BEHAVIOUR.sleepAfter;
  G.sleep = lerp(G.sleep, M.present && drowsy && !G.hover ? 1 : 0, 1 - Math.exp(-dt * (drowsy ? 1.2 : 6)));
  if (G.sleep <= 0.5) G.woke = false;
  const dx = tx - CX, dy = ty - CY, dl = Math.hypot(dx, dy) || 1;
  const bx = CX + clamp(dx * 0.06, -U * 0.16, U * 0.16), by = CY + clamp(dy * 0.04, -U * 0.1, U * 0.1) + Math.sin(t * 1.5) * U * 0.035 * (1 - 0.6 * G.sleep) - G.lift;
  G.vx += ((bx - G.x) * 28 - G.vx * 7.5) * dt;
  G.vy += ((by - G.y) * 28 - G.vy * 7.5) * dt;
  G.x += G.vx * dt;
  G.y += G.vy * dt;
  const tvx = clamp(-G.vx / U * 0.22, -0.22, 0.22), tvy = clamp(-G.vy / U * 0.12, -0.1, 0.1);
  G.trailX = lerp(G.trailX, tvx, 1 - Math.exp(-dt * 6));
  G.trailY = lerp(G.trailY, tvy, 1 - Math.exp(-dt * 6));
  G.lv += (clamp(G.vx / U * 0.12, -0.16, 0.16) + clamp(dx / W * 0.12, -0.06, 0.06) - G.lean) * 60 * dt - G.lv * 9 * dt;
  G.lean += G.lv * dt;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  G.hover = !!(w.path && M.present && (!M.touch || M.down) && ctx.isPointInPath(w.path, M.x * DPR, M.y * DPR));
  G.happy = lerp(G.happy, G.hover ? 1 : 0, 1 - Math.exp(-dt * (G.hover ? 8 : 5)));
  G.glow = lerp(G.glow, G.hover ? 1 : 0, 1 - Math.exp(-dt * 4));
  if (M.spd > BEHAVIOUR.startleSpeed * U / 340 && !G.hover && G.surp < 0.6) {
    G.surp = 1;
    G.liftv += BEHAVIOUR.startleHop;
    burst(w, G.x, G.y - U * 0.1, BEHAVIOUR.startleSparks);
  }
  G.surp = Math.max(0, G.surp - dt * (G.hover ? 4 : 1.3));
  G.press = Math.max(0, G.press - dt * 2.6);
  eyeWeights(w.eyeW, w.eyeV, G, dt);
  const gm = Math.min(1, dl / (U * 1.2));
  springEye(w, dx / dl * gm, dy / dl * gm * 0.85, dt);
  G.sqv += (-G.sq * 200 - G.sqv * 8) * dt;
  G.sq += G.sqv * dt;
  G.liftv -= BEHAVIOUR.gravity * dt * (U / 340);
  G.lift += G.liftv * dt;
  if (G.lift < 0) {
    if (G.liftv < -150) G.sqv += Math.min(6, -G.liftv * 0.012);
    G.lift = 0;
    G.liftv = 0;
  }
  G.phase += dt * (2.4 + Math.abs(G.vx) / U * 3) * (1 - 0.6 * G.sleep);
  G.nextBlink -= dt;
  if (G.nextBlink <= 0 && G.happy < 0.3 && G.press < 0.1 && G.surp < 0.2 && G.sleep < 0.3) {
    G.blinkT = 0;
    G.nextBlink = BEHAVIOUR.blinkGap[0] + Math.random() * BEHAVIOUR.blinkGap[1];
  }
  if (G.blinkT >= 0) {
    G.blinkT += dt;
    const u = G.blinkT / BEHAVIOUR.blinkLength;
    G.blink = u < 0.5 ? u * 2 : Math.max(0, 2 - u * 2);
    if (u >= 1) {
      G.blinkT = -1;
      G.blink = 0;
    }
  }
  for (const p of w.parts) {
    p.t += dt;
    p.vx *= Math.exp(-2.8 * dt);
    p.vy = p.vy * Math.exp(-2.8 * dt) + 40 * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.rot += p.vr * dt;
  }
  for (let i = w.parts.length - 1; i >= 0; i--) if (w.parts[i].t > w.parts[i].life) w.parts.splice(i, 1);
  for (const r of w.rips) r.t += dt;
  for (let i = w.rips.length - 1; i >= 0; i--) if (w.rips[i].t > BEHAVIOUR.rippleLife) w.rips.splice(i, 1);
  if (G.sleep > 0.8 && Math.random() < dt * BEHAVIOUR.zRate) w.zz.push({ x: G.x + U * 0.32, y: G.y - U * 0.4, t: 0 });
  for (const z of w.zz) z.t += dt;
  for (let i = w.zz.length - 1; i >= 0; i--) if (w.zz[i].t > BEHAVIOUR.zLife) w.zz.splice(i, 1);
}
function springEye(w, tx, ty, dt) {
  const G = w.ghost;
  G.gvx += ((tx - G.gx) * 150 - G.gvx * 17) * dt;
  G.gvy += ((ty - G.gy) * 150 - G.gvy * 17) * dt;
  G.gx += G.gvx * dt;
  G.gy += G.gvy * dt;
}

// src/components/ghost/input.ts
function listen(w, canvas) {
  const { pointer: M, ghost: G } = w;
  const hitTest = (x, y) => {
    const { ctx, view } = w;
    if (!w.path) return false;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    return ctx.isPointInPath(w.path, x * view.DPR, y * view.DPR);
  };
  const local = (e) => {
    const r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  const wake = () => {
    if (G.sleep > 0.5 && !G.woke) {
      G.surp = Math.max(G.surp, 0.7);
      G.liftv += BEHAVIOUR.wakeHop;
      G.woke = true;
    }
  };
  const onMove = (e) => {
    const now = performance.now();
    wake();
    [M.x, M.y] = local(e);
    M.present = true;
    M.touch = e.pointerType === "touch";
    M.lastMove = now;
  };
  const onDown = (e) => {
    let hit = G.hover;
    const [x, y] = local(e);
    if (e.pointerType === "touch") {
      wake();
      M.touch = true;
      M.present = true;
      M.px = x;
      M.py = y;
      hit = hitTest(x, y);
    }
    M.down = true;
    M.x = x;
    M.y = y;
    M.lastMove = performance.now();
    if (hit) {
      G.press = 1;
      G.sqv += 7;
      G.liftv += BEHAVIOUR.clickHop;
      burst(w, M.x, M.y, BEHAVIOUR.clickSparks);
      w.rips.push({ x: G.x, y: G.y, t: 0, big: true });
    } else {
      w.rips.push({ x: M.x, y: M.y, t: 0, big: false });
      G.surp = Math.max(G.surp, 0.45);
    }
  };
  const onUp = () => {
    M.down = false;
  };
  const onLeave = (e) => {
    if (e.pointerType !== "touch") M.present = false;
  };
  const onBlur = () => {
    M.present = false;
  };
  addEventListener("pointermove", onMove);
  addEventListener("pointerdown", onDown);
  addEventListener("pointerup", onUp);
  addEventListener("pointercancel", onUp);
  document.addEventListener("pointerleave", onLeave);
  addEventListener("blur", onBlur);
  return () => {
    removeEventListener("pointermove", onMove);
    removeEventListener("pointerdown", onDown);
    removeEventListener("pointerup", onUp);
    removeEventListener("pointercancel", onUp);
    document.removeEventListener("pointerleave", onLeave);
    removeEventListener("blur", onBlur);
  };
}

// src/components/ghost/state.ts
var weights = () => ({ happy: 0, press: 0, surprise: 0, sleep: 0, closed: 0 });
function createWorld(ctx, view) {
  const { W, H, CX, CY } = view;
  return {
    ctx,
    view,
    pattern: null,
    pointer: { x: W * 0.75, y: H * 0.8, px: 0, py: 0, present: false, down: false, touch: false, lastMove: 0, spd: 0 },
    ghost: {
      x: CX,
      y: CY,
      vx: 0,
      vy: 0,
      gx: 0,
      gy: 0,
      gvx: 0,
      gvy: 0,
      lean: 0,
      lv: 0,
      sq: 0,
      sqv: 0,
      happy: 0,
      surp: 0,
      press: 0,
      sleep: 0,
      woke: false,
      blink: 0,
      blinkT: -1,
      nextBlink: BEHAVIOUR.firstBlink,
      phase: 0,
      glow: 0,
      lift: 0,
      liftv: 0,
      trailX: 0,
      trailY: 0,
      hover: false
    },
    parts: [],
    rips: [],
    zz: [],
    dust: [...Array(BEHAVIOUR.dustCount)].map(() => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.5 + Math.random() * 1.6,
      s: 0.2 + Math.random() * 0.8,
      p: Math.random() * TAU
    })),
    eyeW: weights(),
    eyeV: weights(),
    t: 0,
    path: null,
    reducedMotion: false
  };
}

// src/components/ghost/engine.ts
function measure(canvas) {
  const rect = canvas.getBoundingClientRect();
  const W = rect.width, H = rect.height, DPR = Math.min(devicePixelRatio || 1, 2);
  return { W, H, DPR, U: Math.min(W, H) * 0.4, CX: W / 2, CY: H * 0.5 };
}
function startGhost(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {
  };
  const w = createWorld(ctx, measure(canvas));
  const resize = () => {
    const v = measure(canvas), old = w.view;
    if (w.pattern && v.W === old.W && v.H === old.H && v.DPR === old.DPR) return;
    w.view = v;
    canvas.width = v.W * v.DPR;
    canvas.height = v.H * v.DPR;
    w.pattern = buildPattern(v);
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  addEventListener("resize", resize);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const onMotion = () => {
    w.reducedMotion = motion.matches;
  };
  onMotion();
  motion.addEventListener("change", onMotion);
  const unlisten = listen(w, canvas);
  let last = performance.now();
  let raf = requestAnimationFrame(loop);
  function loop(now) {
    const dt = Math.min(0.033, Math.max(1e-3, (now - last) / 1e3));
    last = now;
    if (w.view.W > 0 && w.view.H > 0) {
      update(w, dt);
      draw(w);
    }
    raf = requestAnimationFrame(loop);
  }
  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    removeEventListener("resize", resize);
    motion.removeEventListener("change", onMotion);
    unlisten();
  };
}

// src/components/ghost/GhostBuddy.jsx
function GhostBuddy() {
  const canvasRef = useRef(null);
  useEffect(() => startGhost(canvasRef.current), []);
  return <canvas
    ref={canvasRef}
    role="img"
    aria-label="A small glowing glass ghost that follows your cursor, smiles when you hover it and squishes when you click it."
    className="absolute inset-0 block h-full w-full touch-pan-y select-none"
  />;
}
export {
  GhostBuddy as default
};