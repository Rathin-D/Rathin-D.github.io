// Animations: the quantum butterfly, the triangular billiard, the Krylov
// step counter, and the scattering name. Each is self-contained.
window.VIZ = {};

// Colours come from the page's CSS variables, so the drawings follow light and dark mode.
const TH = {};
function readTheme() {
  const cs = getComputedStyle(document.documentElement), v = (n) => cs.getPropertyValue(n).trim();
  Object.assign(TH, { ink: v("--ink"), ink2: v("--ink-2"), muted: v("--muted"), line: v("--line"), paper2: v("--paper-2"), card: v("--card"), blue: v("--blue"), blueDeep: v("--blue-deep"), inkRGB: v("--ink-rgb"), blueRGB: v("--blue-rgb"), deepRGB: v("--blue-deep-rgb"), faint: v("--line") });
}
readTheme();
window.addEventListener("themechange", readTheme);

const DPR = () => Math.min(2, window.devicePixelRatio || 1);
function fitCanvas(c) {
  const r = c.getBoundingClientRect();
  c.width = Math.round(r.width * DPR());
  c.height = Math.round(r.height * DPR());
  const x = c.getContext("2d");
  x.setTransform(DPR(), 0, 0, DPR(), 0, 0);
  return { x, w: r.width, h: r.height };
}
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------
   1. Quantum butterfly. Half alive, half sketched, in superposition.
   Its antennae continue as two vibrating strings. Every downstroke
   sends out a ripple and a puff of particles that feed a growing
   tornado. Clicking measures the butterfly and collapses its ghosts.
------------------------------------------------------------------ */
VIZ.butterfly = function (stage) {
  const IMG = "assets/img/butterfly.webp";
  const BODY = 0.508;
  const canvas = document.createElement("canvas");
  stage.appendChild(canvas);

  function makeBF(cls) {
    const el = document.createElement("div");
    el.className = "qb " + cls;
    el.innerHTML = `<div class="body-wrap"><div class="half left" style="background-image:url(${IMG})"></div><div class="half right" style="background-image:url(${IMG})"></div></div>`;
    stage.appendChild(el);
    return { el, L: el.querySelector(".left"), R: el.querySelector(".right") };
  }
  const ghosts = [makeBF("g1"), makeBF("g2")];
  ghosts.forEach((g) => (g.el.style.opacity = 0.12));
  const main = makeBF("main");

  const caption = document.createElement("div");
  caption.className = "hero-caption";
  caption.textContent = "click to measure the butterfly";
  stage.appendChild(caption);

  let ctx, W, H;
  const resize = () => ({ x: ctx, w: W, h: H } = fitCanvas(canvas));
  resize();
  window.addEventListener("resize", resize);

  let t = 0, phase = 0, speed = 1, hover = false, lastDown = false;
  let collapse = 0; // 1 right after a measurement, decays to 0
  const ripples = [], puffs = [];
  const tor = [];
  let energy = 0.45; // tornado strength 0..1
  const KETS = ["|0⟩", "|1⟩", "|+⟩", "|−⟩", "⟨ψ|", "|ψ⟩", "⟨0|", "⟨1|", "|↑⟩", "|↓⟩", "|Φ⁺⟩", "⟨φ|ψ⟩"];
  const kets = KETS.concat(KETS.slice(0, 6)).map((txt, i) => ({ txt, h: Math.random(), th: Math.random() * 6.283, s: 0.5 + Math.random() * 0.5, j: 0.15 + 0.85 * (i / 18) }));
  for (let i = 0; i < 950; i++) tor.push({ h: Math.random(), th: Math.random() * 6.283, s: 0.6 + Math.random() * 0.8, j: Math.random() });

  stage.addEventListener("mouseenter", () => (hover = true));
  stage.addEventListener("mouseleave", () => (hover = false));
  let measured = 0, floor = 0.25, frozenPhase = 0; // seconds left in the measured state
  stage.addEventListener("click", () => {
    if (measured > 0) return;
    measured = 2.8; collapse = 1; frozenPhase = phase;
    puffs.length = 0;
    // a measurement keeps two or three random kets, different each time
    kets.forEach((k) => (k.keep = false));
    let pool = kets.filter((k) => k.j <= energy && k.h > 0.15 && k.h < 0.85);
    if (pool.length < 2) pool = kets.filter((k) => k.h > 0.15 && k.h < 0.85);
    if (pool.length < 2) pool = kets.slice();
    const n = 2 + Math.floor(Math.random() * 2);
    for (let i = 0; i < n && pool.length; i++) pool.splice(Math.floor(Math.random() * pool.length), 1)[0].keep = true;
    caption.textContent = "measured. one definite butterfly, and only a few states survive";
  });

  function bfBox() {
    const r = main.el.getBoundingClientRect(), s = stage.getBoundingClientRect();
    return { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.width * 594 / 640 };
  }

  function frame() {
    const dt = 0.016;
    speed += ((hover ? 1.9 : 1) - speed) * 0.05;
    t += dt;
    if (measured > 0) {
      measured -= dt;
      // ease the wings to fully open and hold them there
      const target = Math.round(frozenPhase / (2 * Math.PI)) * 2 * Math.PI;
      frozenPhase += (target - frozenPhase) * 0.12;
      phase = frozenPhase;
      collapse = 1;
      energy *= 0.94;
      floor = 0;
      if (measured <= 0) { caption.textContent = "click to measure the butterfly"; collapse = 0.999; kets.forEach((k) => (k.keep = false)); }
    } else {
      phase += dt * 2.6 * speed;
      floor = Math.min(0.25, floor + 0.0006);
    }
    const flap = 0.5 - 0.5 * Math.cos(phase); // 0 open .. 1 closed
    const ang = 8 + 62 * flap;
    main.L.style.transform = `rotateY(${ang}deg)`;
    main.R.style.transform = `rotateY(${-ang}deg)`;

    // ghosts: shifted copies whose positions oscillate (superposition)
    if (measured <= 0) collapse *= 0.985;
    const spread = (1 - collapse) * 1;
    ghosts.forEach((g, i) => {
      const sgn = i ? 1 : -1;
      const ph = phase + sgn * 0.9;
      const a = 8 + 62 * (0.5 - 0.5 * Math.cos(ph));
      g.L.style.transform = `rotateY(${a}deg)`;
      g.R.style.transform = `rotateY(${-a}deg)`;
      const dx = sgn * (26 + 10 * Math.sin(t * 0.7 + i)) * spread;
      const dy = (12 * Math.cos(t * 0.9 + i * 2)) * spread;
      g.el.style.transform = `translate(${dx}px, calc(-50% + ${dy}px))`;
      g.el.style.opacity = (0.12 * spread).toFixed(3);
    });
    const bob = measured > 0 ? 0 : 8 * Math.sin(t * 1.3);
    main.el.style.transform = `translateY(calc(-50% + ${bob}px))`;

    const B = bfBox();
    const bx = B.x + B.w * BODY, by = B.y + B.h * 0.45 + bob;

    // downstroke: emit a ripple and a puff toward the tornado
    const down = flap > 0.92;
    if (down && !lastDown && !reduceMotion && measured <= 0) {
      ripples.push({ x: bx, y: by, r: B.w * 0.3, a: 0.35 });
      for (let k = 0; k < 14; k++) puffs.push({ x: bx + B.w * 0.25, y: by + (Math.random() - 0.5) * B.h * 0.5, vx: 1.2 + Math.random() * 1.6, vy: (Math.random() - 0.5) * 0.6, life: 1 });
      energy = Math.min(1, energy + 0.035 * speed);
    }
    lastDown = down;
    if (measured <= 0) energy = Math.max(floor, energy * 0.9993);

    ctx.clearRect(0, 0, W, H);

    // ripples: interfering rings, like a wavefunction leaving the wings
    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      r.r += 1.8; r.a *= 0.975;
      for (let k = 0; k < 3; k++) {
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r + k * 9, -0.9, 0.9);
        ctx.strokeStyle = `rgba(${TH.blueRGB},${(r.a * (1 - k * 0.3)).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      if (r.a < 0.01) ripples.splice(i, 1);
    }

    // tornado on the right, its strength grows with the flapping
    const cx = W * 0.84, base = H * 0.9, top = H * 0.08, HH = base - top;
    const E = energy;
    for (const p of tor) {
      p.th += (0.03 + 0.06 * (1 - p.h)) * p.s * (0.2 + E);
      p.h += 0.0012 * p.s * (0.2 + E);
      if (p.h > 1) p.h = 0;
      if (p.j > E) continue;
      const r = (5 + 125 * Math.pow(p.h, 1.7)) * (0.45 + 0.55 * E) * (W < 600 ? 0.55 : 1);
      const sway = 18 * Math.sin(t * 0.8 + p.h * 3) * p.h;
      const x = cx + r * Math.cos(p.th) + sway;
      const y = base - p.h * HH * (0.55 + 0.45 * E) + r * 0.18 * Math.sin(p.th);
      const front = 0.5 + 0.5 * Math.sin(p.th);
      ctx.fillStyle = `rgba(${front > 0.5 ? TH.blueRGB : TH.inkRGB},${(0.12 + 0.5 * front * E).toFixed(3)})`;
      ctx.beginPath(); ctx.arc(x, y, 0.7 + 1.5 * front, 0, 7); ctx.fill();
    }
    // qubits caught in the funnel, as kets and bras
    for (const k of kets) {
      if (!k.keep) {
        k.th += (0.025 + 0.04 * (1 - k.h)) * k.s * (0.2 + E);
        k.h += 0.0009 * k.s * (0.2 + E);
        if (k.h > 1) { k.h = 0; k.th = Math.random() * 6.283; }
        if (k.j > E) continue;
      } else {
        if (k.r0 === undefined) { k.r0 = (5 + 125 * Math.pow(k.h, 1.7)) * (0.45 + 0.55 * Math.max(E, 0.4)) * (W < 600 ? 0.55 : 1); k.y0 = base - k.h * HH * (0.55 + 0.45 * Math.max(E, 0.4)); }
        const x = cx + k.r0 * Math.cos(k.th), y = k.y0;
        ctx.font = `italic 22px "Source Serif 4", Georgia, serif`;
        ctx.fillStyle = `rgba(${TH.blueRGB},0.95)`;
        ctx.fillText(k.txt, x - 14, y);
        continue;
      }
      k.r0 = undefined;
      const r = (5 + 125 * Math.pow(k.h, 1.7)) * (0.45 + 0.55 * E) * (W < 600 ? 0.55 : 1);
      const x = cx + r * Math.cos(k.th) + 18 * Math.sin(t * 0.8 + k.h * 3) * k.h;
      const y = base - k.h * HH * (0.55 + 0.45 * E) + r * 0.18 * Math.sin(k.th);
      const front = 0.5 + 0.5 * Math.sin(k.th);
      const fade = Math.min(1, k.h * 8) * Math.min(1, (1 - k.h) * 6);
      ctx.font = `italic ${Math.round(10 + 7 * front)}px "Source Serif 4", Georgia, serif`;
      ctx.fillStyle = `rgba(${front > 0.5 ? TH.deepRGB : TH.inkRGB},${((0.3 + 0.7 * front) * fade * Math.min(1, 0.3 + E * 2)).toFixed(3)})`;
      ctx.fillText(k.txt, x - 10, y);
    }
    // ground swirl
    ctx.strokeStyle = `rgba(${TH.inkRGB},${(0.08 + 0.12 * E).toFixed(3)})`; ctx.lineWidth = 1;
    for (let k = 1; k <= 3; k++) { ctx.beginPath(); ctx.ellipse(cx, base + 4, 14 * k * (0.5 + E), 3.5 * k * (0.5 + E), 0, 0, 7); ctx.stroke(); }
    // puffs drifting from the butterfly into the funnel
    for (let i = puffs.length - 1; i >= 0; i--) {
      const p = puffs[i];
      const ax = (cx - p.x) * 0.0009, ay = (base - 40 - p.y) * 0.0006;
      p.vx += ax; p.vy += ay; p.x += p.vx; p.y += p.vy; p.life -= 0.006;
      ctx.fillStyle = `rgba(${TH.blueRGB},${(0.5 * p.life).toFixed(3)})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 7); ctx.fill();
      if (p.life <= 0 || p.x > cx + 40) puffs.splice(i, 1);
    }
    requestAnimationFrame(frame);
  }
  frame();
};

/* ------------------------------------------------------------------
   2. Triangular billiard. A ball bouncing in a triangle whose corners
   can be dragged. The path either repeats or fills the table.
------------------------------------------------------------------ */
VIZ.billiard = function (canvas, readout, onChange) {
  let ctx, W, H, P, p, v, n = 0, drag = -1;
  function reset(keep) {
    ({ x: ctx, w: W, h: H } = fitCanvas(canvas));
    if (!keep) P = [[W * 0.08, H * 0.82], [W * 0.92, H * 0.82], [W * 0.31, H * 0.18]];
    const c = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3];
    p = c.slice(); const a = 0.7137; v = [Math.cos(a), -Math.sin(a)]; n = 0; last = -1;
    ctx.clearRect(0, 0, W, H); outline(); info();
  }
  const side = (a, b, q) => (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]);
  function outline() {
    ctx.strokeStyle = TH.ink; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(...P[0]); ctx.lineTo(...P[1]); ctx.lineTo(...P[2]); ctx.closePath(); ctx.stroke();
    ctx.fillStyle = TH.ink; P.forEach((q) => { ctx.beginPath(); ctx.arc(q[0], q[1], 4, 0, 7); ctx.fill(); });
  }
  function angles() {
    return P.map((a, i) => {
      const b = P[(i + 1) % 3], c = P[(i + 2) % 3];
      const u = [b[0] - a[0], b[1] - a[1]], w = [c[0] - a[0], c[1] - a[1]];
      return Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w));
    });
  }
  function info() {
    if (!readout) return;
    readout.innerHTML = "angles <b>" + angles().map((x) => ((x * 180) / Math.PI).toFixed(1) + "°").join(" · ") + "</b>";
    if (onChange) onChange(angles().map((x) => (x * 180) / Math.PI));
  }
  // exact ray tracing: move straight to the next wall, reflect there, and never step outside
  let last = -1;
  function nextHit(skip) {
    let best = null;
    for (let i = 0; i < 3; i++) {
      if (i === skip) continue;
      const a = P[i], b = P[(i + 1) % 3], ex = b[0] - a[0], ey = b[1] - a[1];
      const den = v[0] * ey - v[1] * ex; if (Math.abs(den) < 1e-12) continue;
      const wx = a[0] - p[0], wy = a[1] - p[1];
      const t = (wx * ey - wy * ex) / den, u = (wx * v[1] - wy * v[0]) / den;
      if (t > 1e-9 && u >= -1e-9 && u <= 1 + 1e-9 && (!best || t < best.t)) best = { t, u, i, ex, ey };
    }
    return best;
  }
  function inside(q) { const s0 = side(P[0], P[1], P[2]) > 0 ? 1 : -1; return [0, 1, 2].every((i) => side(P[i], P[(i + 1) % 3], q) * s0 >= -1e-6 * W * W); }
  function restart() { p = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3]; last = -1; }
  function step() {
    if (drag < 0) {
      ctx.strokeStyle = `rgba(${TH.blueRGB},0.16)`; ctx.lineWidth = 1;
      let remain = 16, guard = 0;
      ctx.beginPath(); ctx.moveTo(...p);
      while (remain > 1e-9 && guard++ < 50) {
        const h = nextHit(last);
        if (!h) { restart(); ctx.moveTo(...p); break; }
        if (h.t > remain) { p = [p[0] + v[0] * remain, p[1] + v[1] * remain]; ctx.lineTo(...p); remain = 0; break; }
        p = [p[0] + v[0] * h.t, p[1] + v[1] * h.t]; ctx.lineTo(...p); remain -= h.t;
        if (h.u < 1e-3 || h.u > 1 - 1e-3) {
          // a corner: reflection is not defined there, so send the ball straight back and step slightly inside
          v = [-v[0], -v[1]]; const c = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3];
          p = [p[0] + (c[0] - p[0]) * 1e-3, p[1] + (c[1] - p[1]) * 1e-3]; last = -1;
        } else {
          const L = Math.hypot(h.ex, h.ey), nx = -h.ey / L, ny = h.ex / L, d = v[0] * nx + v[1] * ny;
          v = [v[0] - 2 * d * nx, v[1] - 2 * d * ny]; const m = Math.hypot(v[0], v[1]); v = [v[0] / m, v[1] / m]; last = h.i;
        }
      }
      ctx.stroke();
      if (!inside(p)) restart();
      n += 8;
      if (n > 24000) { ctx.clearRect(0, 0, W, H); outline(); n = 0; }
    }
    requestAnimationFrame(step);
  }
  const pos = (e) => { const r = canvas.getBoundingClientRect(); const t = e.touches ? e.touches[0] : e; return [t.clientX - r.left, t.clientY - r.top]; };
  const down = (e) => { const q = pos(e); drag = P.findIndex((a) => Math.hypot(a[0] - q[0], a[1] - q[1]) < 22); if (drag >= 0) e.preventDefault(); };
  const move = (e) => { if (drag < 0) return; const q = pos(e); P[drag] = [Math.max(6, Math.min(W - 6, q[0])), Math.max(6, Math.min(H - 6, q[1]))]; ctx.clearRect(0, 0, W, H); outline(); info(); e.preventDefault(); };
  const up = () => { if (drag >= 0) { drag = -1; reset(true); } };
  canvas.addEventListener("mousedown", down); canvas.addEventListener("touchstart", down, { passive: false });
  window.addEventListener("mousemove", move); window.addEventListener("touchmove", move, { passive: false });
  window.addEventListener("mouseup", up); window.addEventListener("touchend", up);
  window.addEventListener("resize", () => reset());
  window.addEventListener("themechange", () => reset(true));
  reset(); step();
  // build a triangle from two angles given in degrees, scaled to fit the box
  return {
    setAngles(aDeg, bDeg) {
      const a = (aDeg * Math.PI) / 180, b = (bDeg * Math.PI) / 180, c = Math.PI - a - b;
      if (!(a > 0 && b > 0 && c > 0)) return false;
      const ac = Math.sin(b) / Math.sin(c);
      const pts = [[0, 0], [1, 0], [ac * Math.cos(a), ac * Math.sin(a)]];
      const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
      const minx = Math.min(...xs), maxx = Math.max(...xs), maxy = Math.max(...ys);
      const sc = Math.min((W * 0.84) / (maxx - minx), (H * 0.62) / maxy);
      const ox = (W - sc * (maxx - minx)) / 2 - sc * minx, oy = H * 0.82;
      P = pts.map((q) => [ox + sc * q[0], oy - sc * q[1]]);
      reset(true);
      return true;
    },
  };
};

/* ------------------------------------------------------------------
   3. Krylov step counter. A state starts on step 0 and spreads up the
   staircase. Lanczos coefficients b_n grow and then plateau (chaotic)
   or stay flat on a short chain (regular, with returns).
------------------------------------------------------------------ */
VIZ.stepCounter = function (canvas, readout, buttons) {
  // A schematic walker on the Krylov staircase. In the chaotic case the
  // state climbs, overshoots and settles on a plateau (ramp, peak, slope,
  // plateau). In the regular case it climbs and keeps coming back.
  let ctx, W, H, mode = "chaotic", t = 0;
  const N = 32, T = 13, SPEED = 0.0165;
  const COL = { chaotic: [31, 95, 191], regular: [194, 65, 12] };
  const rgba = (k, a) => `rgba(${COL[k].join(",")},${a})`;
  function dist(m, s, u) {
    const p = new Float64Array(N); let z = 0;
    for (let n = 0; n < N; n++) { p[n] = Math.exp(-((n - m) ** 2) / (2 * s * s)); z += p[n]; }
    for (let n = 0; n < N; n++) p[n] = (1 - u) * p[n] / z + u / N;
    return p;
  }
  const model = {
    chaotic: (t) => dist((N - 1) * (1 - Math.exp(-((t / 2.3) ** 2))), 1.2 + 1.6 * t, 1 / (1 + Math.exp(-(t - 4.6) / 0.75))),
    regular: (t) => { const c = 0.5 - 0.5 * Math.cos(1.05 * t); return dist((N - 1) * 0.72 * c + 1.2 * (1 - Math.exp(-t / 3)), 1.3 + 2.2 * c, 0.03); },
  };
  const mean = (p) => p.reduce((a, v, n) => a + n * v, 0);
  const curves = {};
  for (const k of ["chaotic", "regular"]) { curves[k] = []; for (let s = 0; s <= T; s += 0.05) curves[k].push(mean(model[k](s))); }
  function draw() {
    t += SPEED;
    if (t > T) t = 0;
    const p = model[mode](t);
    ctx.clearRect(0, 0, W, H);
    // staircase
    const left = 20, right = W - 20, bottom = H - 22, stairTop = H * 0.5;
    const sw = (right - left) / N, sh = (bottom - stairTop) / N;
    for (let i = 0; i < N; i++) {
      const x0 = left + i * sw, y0 = bottom - i * sh;
      ctx.fillStyle = TH.paper2; ctx.fillRect(x0, y0, sw, bottom - y0);
      ctx.strokeStyle = TH.ink; ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + sw, y0); ctx.lineTo(x0 + sw, y0 - sh); ctx.stroke();
      const hgt = Math.min(H * 0.3, p[i] * H * 1.4);
      ctx.fillStyle = rgba(mode, Math.min(0.9, 0.25 + p[i] * 5).toFixed(3));
      ctx.fillRect(x0 + 1.2, y0 - hgt, sw - 2.4, hgt);
    }
    const K = mean(p);
    ctx.fillStyle = rgba(mode, 1); ctx.beginPath(); ctx.arc(left + K * sw + sw / 2, bottom - K * sh - 10, 5, 0, 7); ctx.fill();
    // C(t) plot with both curves
    const gx = 44, gy = 30, gw = Math.min(W * 0.55, 300), gh = H * 0.26;
    ctx.fillStyle = TH.card; ctx.fillRect(gx, gy, gw, gh);
    ctx.strokeStyle = TH.ink; ctx.lineWidth = 0.8; ctx.strokeRect(gx, gy, gw, gh);
    const X = (s) => gx + (s / T) * gw, Y = (c) => gy + gh - (c / (N - 1)) * gh * 0.95;
    ctx.setLineDash([3, 3]); ctx.strokeStyle = TH.muted; ctx.beginPath(); ctx.moveTo(gx, Y((N - 1) / 2)); ctx.lineTo(gx + gw, Y((N - 1) / 2)); ctx.stroke(); ctx.setLineDash([]);
    for (const k of ["regular", "chaotic"]) {
      const on = k === mode, c = curves[k];
      ctx.beginPath();
      const upto = on ? Math.floor(t / 0.05) : c.length - 1;
      for (let i = 0; i <= upto && i < c.length; i++) { const x = X(i * 0.05), y = Y(c[i]); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.strokeStyle = on ? rgba(k, 1) : rgba(k, 0.3); ctx.lineWidth = on ? 1.8 : 1; ctx.stroke();
    }
    ctx.fillStyle = TH.ink2; ctx.font = "11px IBM Plex Mono, monospace";
    ctx.save(); ctx.translate(gx - 10, gy + gh / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = "center"; ctx.fillText("C(t)", 0, 0); ctx.restore();
    ctx.textAlign = "right"; ctx.fillText("time", gx + gw, gy + gh + 14); ctx.textAlign = "left";
    // legend
    [["chaotic", "chaotic"], ["regular", "regular"]].forEach(([k, lab], i) => {
      const lx = gx + gw - 74, ly = gy + 12 + i * 14;
      ctx.strokeStyle = rgba(k, k === mode ? 1 : 0.45); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(lx, ly - 4); ctx.lineTo(lx + 14, ly - 4); ctx.stroke();
      ctx.fillStyle = k === mode ? TH.ink : TH.muted; ctx.fillText(lab, lx + 19, ly);
    });
    if (readout) readout.innerHTML = `average step <b>${K.toFixed(1)}</b>`;
    requestAnimationFrame(draw);
  }
  function resize() { ({ x: ctx, w: W, h: H } = fitCanvas(canvas)); }
  if (buttons) buttons.forEach((bt) => bt.addEventListener("click", () => { mode = bt.dataset.mode; buttons.forEach((o) => o.classList.toggle("on", o === bt)); t = 0; }));
  window.addEventListener("resize", resize);
  resize(); draw();
};

/* ------------------------------------------------------------------
   4. Scattering name with ripples. A tiny nudge of the cursor,
   iterated through the logistic map, sends letters far apart.
------------------------------------------------------------------ */
VIZ.scatterName = function (el, area) {
  /* The letters are a chain of coupled, damped oscillators in reading order.
     A touch kicks the letter under the finger (found in two dimensions, so a
     line break does not confuse it) with a chaotic (logistic-map) force. The
     kick travels along the chain at a finite speed and weakens with distance,
     so letters far away move less, but never exactly zero. */
  el.innerHTML = el.textContent.trim().split(" ").map((w) => `<span style="white-space:nowrap;display:inline-block">${[...w].map((c) => `<span class="l" style="display:inline-block;will-change:transform">${c}</span>`).join("")}</span>`).join(" ");
  const sp = [...el.querySelectorAll(".l")], N = sp.length;
  const F = ["x", "y", "r"], u = {}, v = {};
  F.forEach((f) => { u[f] = new Float32Array(N); v[f] = new Float32Array(N); });
  const K = 0.1, W0 = 0.006, G = 0.08, DV = 0.1;       // coupling (speed), restoring pull, damping, neighbour friction
  const SC = { x: 1, y: 1, r: 60 };           // em, em, degrees
  let px = [], py = [], nb = [], z = 0.37, active = false, idle = 0, sig = "";
  area.style.position = "relative";
  // letter centres in the page layout, ignoring their current motion
  const measure = () => {
    px = sp.map((s) => s.offsetLeft + s.offsetWidth / 2);
    py = sp.map((s) => s.offsetTop + s.offsetHeight / 2);
    const key = px.map((x, i) => Math.round(x) + "," + Math.round(py[i])).join(";");
    if (key === sig) return; sig = key;
    // springs join each letter to the next one in reading order, as in a line of text;
    // the spring across a line break is weaker, so the next line feels the touch only a little
    const h = (sp[0] && sp[0].offsetHeight) || 40;
    nb = sp.map((_, i) => [i - 1, i + 1].filter((j) => j >= 0 && j < N).map((j) => [j, Math.abs(py[j] - py[i]) > 0.5 * h ? 0.25 : 1]));
  };
  const c = document.createElement("canvas");
  c.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
  area.prepend(c);
  let ctx, rip = [];
  const fit = () => { ctx = fitCanvas(c).x; measure(); };
  fit(); window.addEventListener("resize", fit);
  if (document.fonts) document.fonts.ready.then(measure);
  let lastKick = 0;
  const kick = (x, y, strength, force) => {
    rip.push({ x, y, r: 0 }); if (rip.length > 16) rip.shift();
    const now = performance.now();
    if (!force && now - lastKick < 110) return;   // a few gentle kicks per second, not one per mouse event
    measure();                                      // layout may have changed (fonts, photo, screen width)
    // the letter nearest the finger, in two dimensions
    let j = 0, best = 1e9;
    for (let i = 0; i < N; i++) { const dd = Math.hypot(px[i] - x, (py[i] - y) * 1.3); if (dd < best) { best = dd; j = i; } }
    if (best > 1.2 * (sp[j].offsetHeight || 40)) return;   // not on the name
    lastKick = now;
    // one smooth bump on the touched letter and its springs,
    // partly shared and partly letter by letter, so the letters scramble without jittering
    const dir = {}; F.forEach((f) => { z = 3.99 * z * (1 - z); dir[f] = z - 0.5; });
    const line = (i) => Math.abs(py[i] - py[j]) > 0.5 * (sp[j].offsetHeight || 40) ? 0.25 : 1;
    for (let i = Math.max(0, j - 3); i <= Math.min(N - 1, j + 3); i++) {
      const g = Math.exp(-((i - j) ** 2) / 2.5) * line(i) * strength;
      F.forEach((f) => { z = 3.99 * z * (1 - z); v[f][i] += (0.5 * dir[f] + 0.7 * (z - 0.5)) * 0.34 * g; });
    }
    active = true; idle = 0;
  };
  let last = null;
  area.addEventListener("pointermove", (e) => {
    const r0 = area.getBoundingClientRect(), x = e.clientX - r0.left, y = e.clientY - r0.top;
    const d = last ? Math.min(1, Math.hypot(x - last.x, y - last.y) / 12) : 1;
    last = { x, y }; kick(x, y, 0.6 + 0.4 * d);
  });
  area.addEventListener("pointerdown", (e) => { const r0 = area.getBoundingClientRect(); kick(e.clientX - r0.left, e.clientY - r0.top, 1.6, true); });
  area.addEventListener("pointerleave", () => (last = null));
  const step = () => {
    F.forEach((f) => {
      const U = u[f], V = v[f];
      for (let i = 0; i < N; i++) {
        let L = 0; for (const [j, w] of nb[i]) L += w * (U[j] - U[i]);
        V[i] += K * L - W0 * U[i] - G * V[i];
      }
      // damp neighbouring letters moving against each other (removes fast jitter, keeps the wave)
      const Vc = V.slice();
      for (let i = 0; i < N; i++) { let L = 0; for (const [j, w] of nb[i]) L += w * (Vc[j] - Vc[i]); V[i] += DV * L; }
      for (let i = 0; i < N; i++) U[i] += V[i];
    });
  };
  (function d() {
    const r = c.getBoundingClientRect();
    ctx.clearRect(0, 0, r.width, r.height);
    rip.forEach((o) => { o.r += 1.5; ctx.strokeStyle = `rgba(${TH.blueRGB},${Math.max(0, 0.3 - o.r / 220).toFixed(3)})`; ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, 7); ctx.stroke(); });
    rip = rip.filter((o) => o.r < 66);
    if (active) {
      step();
      let e = 0;
      sp.forEach((s, i) => {
        const a = Math.hypot(u.x[i], u.y[i]);
        e += a + Math.abs(v.x[i]) + Math.abs(v.y[i]);
        s.style.transform = `translate(${(u.x[i] * SC.x).toFixed(3)}em,${(u.y[i] * SC.y).toFixed(3)}em) rotate(${(u.r[i] * SC.r).toFixed(1)}deg)`;
        // colour follows the motion: still letters stay ink, moving letters turn the butterfly's blue
        const m = Math.min(100, Math.round((a + Math.abs(u.r[i]) * 0.6) / 0.14 * 100));
        s.style.color = m > 4 ? `color-mix(in srgb, var(--blue) ${m}%, var(--ink))` : "";
      });
      if (e < 1e-3 * N && ++idle > 30) { active = false; sp.forEach((s) => { s.style.transform = ""; s.style.color = ""; }); F.forEach((f) => { u[f].fill(0); v[f].fill(0); }); }
    }
    requestAnimationFrame(d);
  })();
};

VIZ.zeno = function (canvas, readout, slider, label) {
  /* The quantum Zeno effect on the Krylov staircase. A quantum state starts
     on step 0 and spreads up the staircase under its Hamiltonian, a chain
     with hopping b_n between neighbouring steps. Every tau time units we
     ask "are you still on step 0?". We follow the average over all answers,
     the density matrix rho, so each look removes the coherence between
     step 0 and the other steps. Looking rarely lets the state climb.
     Looking often keeps pinning it to step 0, and the walker barely moves. */
  let ctx, W, H;
  const N = 32, M = N * N, b = new Float64Array(N);
  let zz = 0.31;
  for (let n = 1; n < N; n++) { zz = 3.9 * zz * (1 - zz); b[n] = Math.min(2.4, 0.55 * Math.sqrt(n * (n + 1))) * (n > 3 ? 0.5 + 1.0 * zz : 1); }
  const Hl = (A, i, j) => (i > 0 ? b[i] * A[(i - 1) * N + j] : 0) + (i < N - 1 ? b[i + 1] * A[(i + 1) * N + j] : 0);
  const Hr = (A, i, j) => (j > 0 ? b[j] * A[i * N + j - 1] : 0) + (j < N - 1 ? b[j + 1] * A[i * N + j + 1] : 0);
  // d rho / dt = -i [H, rho], rho = R + i I
  function f(R, I, dR, dI) { for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const k = i * N + j; dR[k] = Hl(I, i, j) - Hr(I, i, j); dI[k] = -(Hl(R, i, j) - Hr(R, i, j)); } }
  const k = Array.from({ length: 8 }, () => new Float64Array(M)), tR = new Float64Array(M), tI = new Float64Array(M);
  function rk4(R, I, h) {
    f(R, I, k[0], k[1]);
    for (let q = 0; q < M; q++) { tR[q] = R[q] + h / 2 * k[0][q]; tI[q] = I[q] + h / 2 * k[1][q]; } f(tR, tI, k[2], k[3]);
    for (let q = 0; q < M; q++) { tR[q] = R[q] + h / 2 * k[2][q]; tI[q] = I[q] + h / 2 * k[3][q]; } f(tR, tI, k[4], k[5]);
    for (let q = 0; q < M; q++) { k[2][q] += k[4][q]; k[3][q] += k[5][q]; tR[q] = R[q] + h * k[4][q]; tI[q] = I[q] + h * k[5][q]; } f(tR, tI, k[4], k[5]);
    for (let q = 0; q < M; q++) { R[q] += h / 6 * (k[0][q] + 2 * k[2][q] + k[4][q]); I[q] += h / 6 * (k[1][q] + 2 * k[3][q] + k[5][q]); }
  }
  const lookAt = (R, I) => { for (let j = 1; j < N; j++) { R[j] = I[j] = 0; R[j * N] = I[j * N] = 0; } };
  const meanStep = (R) => { let K = 0; for (let n = 0; n < N; n++) K += n * R[n * N + n]; return K; };
  const T = 16, DT = 0.01, SPEED = 0.04;
  // the same state when nobody looks, for comparison
  const ref = []; { const R = new Float64Array(M), I = new Float64Array(M); R[0] = 1; for (let s = 0; s <= T + 1e-9; s += DT) { if (Math.round(s / DT) % 5 === 0) ref.push(meanStep(R)); rk4(R, I, DT); } }
  const refMax = Math.max(...ref);
  const tauOf = () => { const v = slider ? +slider.value : 0.5; return 4 * Math.pow(0.012 / 4, v); };   // 0: every 4 time units, 1: every 0.012
  let R, I, t, nextLook, hist, flashes, looks;
  function start() { R = new Float64Array(M); I = new Float64Array(M); R[0] = 1; t = 0; nextLook = tauOf(); hist = []; flashes = []; looks = 0; }
  start();
  const showTau = () => { if (label) { const tau = tauOf(); label.textContent = tau >= 3.5 ? "almost never" : tau > 0.6 ? "rarely" : tau > 0.08 ? "often" : "constantly"; } };
  showTau();
  if (slider) slider.addEventListener("input", () => { showTau(); start(); });
  function draw() {
    let left = SPEED;
    while (left > 1e-9) {
      const h = Math.min(DT, left, nextLook - t);
      if (h > 1e-9) { rk4(R, I, h); t += h; left -= h; }
      if (t >= nextLook - 1e-9) { lookAt(R, I); looks++; nextLook = t + tauOf(); if (tauOf() > 0.15 || looks % 6 === 0) flashes.push({ a: 1 }); }
    }
    if (t > T) start();
    const p = new Float64Array(N); for (let n = 0; n < N; n++) p[n] = Math.max(0, R[n * N + n]);
    const K = meanStep(R);
    hist.push([t, K]);
    ctx.clearRect(0, 0, W, H);
    const L = 20, Rx = W - 20, bottom = H - 22, stairTop = H * 0.5;
    const sw = (Rx - L) / N, sh = (bottom - stairTop) / N;
    for (let i = 0; i < N; i++) {
      const x0 = L + i * sw, y0 = bottom - i * sh;
      ctx.fillStyle = TH.paper2; ctx.fillRect(x0, y0, sw, bottom - y0);
      ctx.strokeStyle = TH.ink; ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + sw, y0); ctx.lineTo(x0 + sw, y0 - sh); ctx.stroke();
      const hgt = Math.min(H * 0.3, p[i] * H * 0.9);
      ctx.fillStyle = `rgba(${TH.blueRGB},${Math.min(0.9, 0.25 + p[i] * 4).toFixed(3)})`;
      ctx.fillRect(x0 + 1.2, y0 - hgt, sw - 2.4, hgt);
    }
    // every look shows as a ring around step 0
    const cx0 = L + sw / 2, cy0 = bottom - 14;
    flashes.forEach((fl) => { fl.a -= 0.04; if (fl.a <= 0) return; ctx.strokeStyle = `rgba(194,65,12,${fl.a.toFixed(3)})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx0, cy0, 8 + (1 - fl.a) * 20, 0, 7); ctx.stroke(); });
    flashes = flashes.filter((fl) => fl.a > 0);
    ctx.fillStyle = `rgb(${TH.blueRGB})`; ctx.beginPath(); ctx.arc(L + K * sw + sw / 2, bottom - K * sh - 10, 5, 0, 7); ctx.fill();
    // average step over time, compared with nobody looking
    const gx = 44, gy = 30, gw = Math.min(W * 0.55, 300), gh = H * 0.26;
    ctx.fillStyle = TH.card; ctx.fillRect(gx, gy, gw, gh);
    ctx.strokeStyle = TH.ink; ctx.lineWidth = 0.8; ctx.strokeRect(gx, gy, gw, gh);
    const X = (s) => gx + (s / T) * gw, Y = (c) => gy + gh - Math.min(1, c / (refMax * 1.12)) * gh;
    ctx.beginPath(); ref.forEach((c, i) => { const x = X(i * DT * 5), y = Y(c); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
    ctx.setLineDash([3, 3]); ctx.strokeStyle = TH.muted; ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); hist.forEach(([s, c], i) => (i ? ctx.lineTo(X(s), Y(c)) : ctx.moveTo(X(s), Y(c))));
    ctx.strokeStyle = `rgb(${TH.blueRGB})`; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.fillStyle = TH.ink2; ctx.font = "11px IBM Plex Mono, monospace";
    ctx.save(); ctx.translate(gx - 10, gy + gh / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = "center"; ctx.fillText("C(t)", 0, 0); ctx.restore();
    ctx.textAlign = "right"; ctx.fillText("time", gx + gw, gy + gh + 14);
    ctx.textAlign = "left"; ctx.fillStyle = TH.muted; ctx.fillText("- - nobody looks", gx, gy + gh + 14);
    if (readout) readout.innerHTML = `average step <b>${K.toFixed(1)}</b>`;
    requestAnimationFrame(draw);
  }
  function resize() { ({ x: ctx, w: W, h: H } = fitCanvas(canvas)); }
  window.addEventListener("resize", resize);
  resize(); draw();
};

/* ------------------------------------------------------------------
   5. Entanglement across time. A measured signal with two moments
   joined by an arc. Their correlation is shown as it changes.
------------------------------------------------------------------ */
VIZ.time = function (canvas) {
  let ctx, W, H, t = 0;
  const fit = () => ({ x: ctx, w: W, h: H } = fitCanvas(canvas));
  fit(); window.addEventListener("resize", fit);
  const sig = (s) => Math.cos(1.6 * s) * Math.exp(-0.04 * s) + 0.25 * Math.cos(4.1 * s + 0.6);
  (function d() {
    t += 0.012;
    ctx.clearRect(0, 0, W, H);
    const y0 = H * 0.55, A = H * 0.22, x0 = 24, x1 = W - 24, T = 14;
    const X = (s) => x0 + ((x1 - x0) * s) / T;
    ctx.strokeStyle = TH.line; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y0); ctx.stroke();
    ctx.beginPath();
    for (let s = 0; s <= T; s += 0.05) { const y = y0 - A * sig(s); s ? ctx.lineTo(X(s), y) : ctx.moveTo(X(s), y); }
    ctx.strokeStyle = TH.ink; ctx.lineWidth = 1.1; ctx.stroke();
    const t1 = 2 + 1.2 * Math.sin(t * 0.7), t2 = t1 + 4 + 3 * (0.5 + 0.5 * Math.sin(t * 0.43));
    const c = sig(t1) * sig(t2);
    [t1, t2].forEach((s, i) => {
      ctx.strokeStyle = `rgba(${TH.blueRGB},0.5)`; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(X(s), H * 0.18); ctx.lineTo(X(s), H * 0.9); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = TH.blue; ctx.beginPath(); ctx.arc(X(s), y0 - A * sig(s), 4.5, 0, 7); ctx.fill();
      ctx.fillStyle = TH.ink2; ctx.font = "12px IBM Plex Mono, monospace"; ctx.fillText(i ? "t₂" : "t₁", X(s) - 7, H * 0.95);
    });
    const mx = (X(t1) + X(t2)) / 2, span = X(t2) - X(t1);
    ctx.beginPath(); ctx.moveTo(X(t1), H * 0.18); ctx.quadraticCurveTo(mx, H * 0.18 - span * 0.25, X(t2), H * 0.18);
    ctx.strokeStyle = c < 0 ? TH.blueDeep : TH.blue; ctx.lineWidth = 1 + 3 * Math.abs(c); ctx.stroke();
    ctx.fillStyle = TH.ink2; ctx.font = "12px IBM Plex Mono, monospace";
    ctx.fillText(`C(t₁,t₂) = ${c.toFixed(2)}`, 16, 22);
    requestAnimationFrame(d);
  })();
};

/* ------------------------------------------------------------------
   6. Geometry from qubits. A tiling of the hyperbolic disk by ideal
   triangles, with a ring of boundary spins that flip in time.
------------------------------------------------------------------ */
VIZ.tiling = function (canvas) {
  // A regular {4,5} tiling of the Poincare disk, squares meeting five at a
  // vertex, built layer by layer from a central square by reflections, as in
  // the inflation picture of discrete holography. The rim carries spins.
  const P = 4, Q = 5;
  let ctx, W, H, rot = 0, t = 0, img = null;
  const C = (re, im) => ({ re, im });
  const sub = (a, b) => C(a.re - b.re, a.im - b.im), add = (a, b) => C(a.re + b.re, a.im + b.im);
  const abs2 = (a) => a.re * a.re + a.im * a.im;
  const conjInv = (z, c, R2) => { const d = sub(z, c), m = abs2(d); return add(c, C((R2 * d.re) / m, (R2 * d.im) / m)); };
  // circle orthogonal to the unit circle through a and b, or null for a diameter
  function geo(a, b) {
    const cr = a.re * b.im - a.im * b.re;
    if (Math.abs(cr) < 1e-9) return null;
    const A = (1 + abs2(a)) / 2, B = (1 + abs2(b)) / 2;
    const cx = (A * b.im - B * a.im) / cr, cy = (B * a.re - A * b.re) / cr;
    return { c: C(cx, cy), R2: cx * cx + cy * cy - 1 };
  }
  function reflect(z, a, b) {
    const g = geo(a, b);
    if (!g) { const u = Math.atan2(b.im - a.im, b.re - a.re); const r = Math.hypot(z.re, z.im), th = Math.atan2(z.im, z.re); return C(r * Math.cos(2 * u - th), r * Math.sin(2 * u - th)); }
    return conjInv(z, g.c, g.R2);
  }
  // build the tiling
  const r0 = Math.sqrt(Math.cos(Math.PI / P + Math.PI / Q) / Math.cos(Math.PI / P - Math.PI / Q));
  const first = [...Array(P)].map((_, k) => C(r0 * Math.cos((2 * Math.PI * k) / P + Math.PI / 4), r0 * Math.sin((2 * Math.PI * k) / P + Math.PI / 4)));
  const key = (poly) => { const c = poly.reduce((s, z) => add(s, z), C(0, 0)); return Math.round((c.re / P) * 4000) + "," + Math.round((c.im / P) * 4000); };
  const polys = [{ v: first, layer: 0 }], seen = new Set([key(first)]);
  for (let q = 0; q < polys.length && polys.length < 2600; q++) {
    const { v, layer } = polys[q];
    for (let e = 0; e < P; e++) {
      const a = v[e], b = v[(e + 1) % P];
      const nv = v.map((z) => reflect(z, a, b));
      const cen = nv.reduce((s, z) => add(s, z), C(0, 0));
      if (Math.hypot(cen.re / P, cen.im / P) > 0.985) continue;
      const k = key(nv);
      if (seen.has(k)) continue;
      seen.add(k); polys.push({ v: nv, layer: layer + 1 });
    }
  }
  function render() {
    const R = Math.min(W - 60, H - 90) * 0.42, S = Math.ceil(2 * R + 4);
    img = document.createElement("canvas"); img.width = S * DPR(); img.height = S * DPR();
    const g = img.getContext("2d"); g.setTransform(DPR(), 0, 0, DPR(), S / 2 * DPR(), S / 2 * DPR());
    const X = (z) => [z.re * R, z.im * R];
    function edgePath(a, b, first) {
      const gg = geo(a, b);
      if (first) g.moveTo(...X(a));
      if (!gg) { g.lineTo(...X(b)); return; }
      const s0 = Math.atan2(a.im - gg.c.im, a.re - gg.c.re), s1 = Math.atan2(b.im - gg.c.im, b.re - gg.c.re);
      let d = s1 - s0; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      g.arc(gg.c.re * R, gg.c.im * R, Math.sqrt(gg.R2) * R, s0, s1, d < 0);
    }
    for (const { v, layer } of polys) {
      g.beginPath();
      v.forEach((a, e) => edgePath(a, v[(e + 1) % P], e === 0));
      g.closePath();
      g.fillStyle = layer % 2 ? `rgba(${TH.blueRGB},0.10)` : "rgba(255,255,255,0.0)";
      if (layer === 0) g.fillStyle = `rgba(${TH.blueRGB},0.22)`;
      g.fill();
      g.strokeStyle = `rgba(${TH.deepRGB},${Math.max(0.12, 0.8 - layer * 0.11).toFixed(2)})`;
      g.lineWidth = Math.max(0.35, 1.3 - layer * 0.16);
      g.stroke();
    }
  }
  const fit = () => { ({ x: ctx, w: W, h: H } = fitCanvas(canvas)); render(); };
  fit(); window.addEventListener("resize", fit); window.addEventListener("themechange", render);
  (function d() {
    t += 0.016;
    ctx.clearRect(0, 0, W, H);
    const R = Math.min(W - 60, H - 90) * 0.42, cx = W / 2, cy = (H - 30) / 2, S = img.width / DPR();
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.drawImage(img, -S / 2, -S / 2, S, S); ctx.restore();
    ctx.strokeStyle = TH.ink; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke();
    const n = 48;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 2 * Math.PI + rot, up = Math.sin(t * 1.3 + i * 0.9 + Math.sin(i * 0.37) * 4) > 0;
      const x = cx + (R + 12) * Math.cos(a), y = cy + (R + 12) * Math.sin(a), dx = Math.cos(a) * 6 * (up ? 1 : -1), dy = Math.sin(a) * 6 * (up ? 1 : -1);
      ctx.strokeStyle = up ? TH.blue : TH.ink; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(x - dx, y - dy); ctx.lineTo(x + dx, y + dy); ctx.stroke();
      ctx.fillStyle = ctx.strokeStyle; ctx.beginPath(); ctx.arc(x + dx, y + dy, 1.6, 0, 7); ctx.fill();
    }
    requestAnimationFrame(d);
  })();
};

/* ------------------------------------------------------------------
   7. Teaching machines. A chain of tensors, with learners that each
   update their own stretch. Even learners act, then odd learners.
------------------------------------------------------------------ */
VIZ.swarm = function (canvas) {
  let ctx, W, H, t = 0;
  const fit = () => ({ x: ctx, w: W, h: H } = fitCanvas(canvas));
  fit(); window.addEventListener("resize", fit);
  const N = 24, L = 6, nL = N / L;
  const acc = new Float64Array(N).fill(0.15);
  (function d() {
    t += 0.016;
    ctx.clearRect(0, 0, W, H);
    const x0 = 30, x1 = W - 30, y = H * 0.52, dx = (x1 - x0) / (N - 1);
    const phaseLen = 2.2, ph = Math.floor(t / phaseLen) % 2, frac = (t % phaseLen) / phaseLen;
    // learners
    for (let k = 0; k < nL; k++) {
      const active = k % 2 === ph;
      const a = x0 + k * L * dx - dx * 0.4, b = x0 + ((k + 1) * L - 1) * dx + dx * 0.4;
      ctx.strokeStyle = active ? TH.blue : TH.faint; ctx.lineWidth = active ? 1.6 : 1;
      ctx.beginPath(); ctx.moveTo(a, y - 44); ctx.lineTo(a, y - 52); ctx.lineTo(b, y - 52); ctx.lineTo(b, y - 44); ctx.stroke();
      ctx.fillStyle = active ? TH.blue : TH.muted; ctx.font = "11px IBM Plex Mono, monospace";
      ctx.fillText(`learner ${k + 1}`, a, y - 60);
      if (active) for (let i = k * L; i < (k + 1) * L; i++) acc[i] = Math.min(1, acc[i] + 0.0025 * (1 - acc[i]) * 3);
    }
    // bonds and tensors
    ctx.strokeStyle = TH.ink; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
    for (let i = 0; i < N; i++) {
      const x = x0 + i * dx, k = Math.floor(i / L), active = k % 2 === ph;
      ctx.strokeStyle = TH.ink; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 18); ctx.stroke();
      const glow = active ? 0.5 + 0.5 * Math.sin(frac * Math.PI) : 0;
      ctx.fillStyle = `rgba(${TH.blueRGB},${(0.15 + 0.75 * acc[i]).toFixed(3)})`;
      ctx.fillRect(x - 7, y - 7, 14, 14);
      if (glow > 0.05) { ctx.strokeStyle = `rgba(${TH.blueRGB},${(glow * 0.6).toFixed(2)})`; ctx.strokeRect(x - 10, y - 10, 20, 20); }
    }
    const f = acc.reduce((s, v) => s + v, 0) / N;
    ctx.fillStyle = TH.ink2; ctx.font = "12px IBM Plex Mono, monospace";
    ctx.fillText(`shared state · fidelity ${f.toFixed(2)}`, 16, 22);
    ctx.fillStyle = TH.paper2; ctx.fillRect(16, H - 40, W - 32, 6);
    ctx.fillStyle = TH.blue; ctx.fillRect(16, H - 40, (W - 32) * f, 6);
    if (f > 0.985) acc.fill(0.15);
    requestAnimationFrame(d);
  })();
};
