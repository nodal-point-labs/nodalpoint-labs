"use client";

import { useEffect, useRef } from "react";
import { THEME_EVENT } from "./Chrome";

/** Fired by the conversation panel on each message; the mark sends a dot down one arm. */
export const MSG_EVENT = "np:msg";

// The logo mark (three arms meeting at one point) drawn as an extruded wireframe.
const SEG: [number, number][] = [[-1, -0.875], [1, -0.625], [-0.75, 1]];
const R = 0.27, BW = 0.15, DEP = 0.3;

type Dot = { b: number; t: number; v: number; out: boolean };

export function HeroMark() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current!, k = c.getContext("2d")!, hero = c.parentElement!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, D = 1, C = { x: 0, y: 0 }, S = 1, FG = "11,13,18", SG = "68,83,240";
    let dots: Dot[] = [], rings: { k: number; a: number }[] = [], live = false, last = 0, acc = 0, raf = 0;

    const bars = SEG.map(([px, py]) => {
      const L = Math.hypot(px, py), ux = px / L, uy = py / L, nx = (-uy * BW) / 2, ny = (ux * BW) / 2;
      const qx = ux * (R + 0.07), qy = uy * (R + 0.07);
      return { p: [px, py], q: [qx, qy], c: [[px + nx, py + ny], [qx + nx, qy + ny], [qx - nx, qy - ny], [px - nx, py - ny]] as [number, number][] };
    });
    const circ = (r: number, n = 72) => Array.from({ length: n }, (_, i) => [Math.cos((i / n) * Math.PI * 2) * r, Math.sin((i / n) * Math.PI * 2) * r] as [number, number]);
    const P = (x: number, y: number, z: number, th: number): [number, number] => {
      const cs = Math.cos(th), sn = Math.sin(th), X = x * cs + z * sn, Z = -x * sn + z * cs, ph = 0.34;
      return [C.x + X * S, C.y + (y * Math.cos(ph) + Z * Math.sin(ph)) * S];
    };
    const col = (a: number) => `rgba(${FG},${a})`;
    const poly = (pts: [number, number][], z: number, th: number) => {
      k.beginPath(); pts.forEach(([x, y], i) => { const [sx, sy] = P(x, y, z, th); if (i) k.lineTo(sx, sy); else k.moveTo(sx, sy); }); k.closePath(); k.stroke();
    };
    const edge = (p: [number, number], th: number) => {
      const [x0, y0] = P(p[0], p[1], 0, th), [x1, y1] = P(p[0], p[1], DEP, th); k.beginPath(); k.moveTo(x0, y0); k.lineTo(x1, y1); k.stroke();
    };

    function size() {
      const cs = getComputedStyle(document.documentElement);
      FG = cs.getPropertyValue("--fg").trim() || FG; SG = cs.getPropertyValue("--sig").trim() || SG;
      D = Math.min(devicePixelRatio || 1, 2); W = hero.clientWidth; H = hero.clientHeight;
      c.width = W * D; c.height = H * D;
      const wide = W > 900;
      C = wide ? { x: W * 0.74, y: H * 0.5 } : { x: W * 0.5, y: 175 };
      S = wide ? Math.min(W * 0.17, H * 0.28) : 78;
      if (reduce || !live) draw(0, 0);
    }

    function draw(dt: number, now: number) {
      const th = -0.6 + Math.sin(now / 7000) * 0.1;
      k.setTransform(1, 0, 0, 1, 0, 0); k.clearRect(0, 0, c.width, c.height); k.setTransform(D, 0, 0, D, 0, 0);
      k.lineWidth = 1; k.lineJoin = "round";
      k.strokeStyle = col(0.16); bars.forEach((b) => poly(b.c, DEP, th)); poly(circ(R), DEP, th);
      k.strokeStyle = col(0.3); bars.forEach((b) => b.c.forEach((p) => edge(p, th)));
      const ring = circ(R, 144); let lo = 0, hi = 0;
      ring.forEach((p, i) => { const x = P(p[0], p[1], 0, th)[0]; if (x < P(...ring[lo], 0, th)[0]) lo = i; if (x > P(...ring[hi], 0, th)[0]) hi = i; });
      edge(ring[lo], th); edge(ring[hi], th);
      k.strokeStyle = col(0.78); bars.forEach((b) => poly(b.c, 0, th)); poly(circ(R), 0, th);
      k.strokeStyle = col(0.32); poly(circ(R * 0.62), 0, th);
      k.fillStyle = `rgb(${SG})`; k.beginPath();
      circ(R * 0.36, 48).forEach(([x, y], i) => { const [sx, sy] = P(x, y, 0, th); if (i) k.lineTo(sx, sy); else k.moveTo(sx, sy); });
      k.closePath(); k.fill();
      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i]; r.k += dt * 0.9; r.a -= dt * 1.1;
        if (r.a <= 0) { rings.splice(i, 1); continue; }
        k.strokeStyle = `rgba(${SG},${r.a})`; poly(circ(R * r.k), 0, th);
      }
      for (let i = dots.length - 1; i >= 0; i--) {
        const d = dots[i]; d.t += dt * d.v;
        if (d.t >= 1) { dots.splice(i, 1); if (!d.out) rings.push({ k: 1, a: 0.7 }); continue; }
        const b = bars[d.b], t = d.out ? 1 - d.t : d.t;
        const [sx, sy] = P(b.p[0] + (b.q[0] - b.p[0]) * t, b.p[1] + (b.q[1] - b.p[1]) * t, 0, th);
        k.fillStyle = d.out ? `rgb(${SG})` : col(0.9); k.beginPath(); k.arc(sx, sy, 2.4, 0, Math.PI * 2); k.fill();
      }
    }

    function loop(now: number) {
      if (!live) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
      acc += dt * 0.35;
      while (acc > 1) { acc--; dots.push({ b: (Math.random() * 3) | 0, t: 0, v: 0.45, out: false }); }
      draw(dt, now);
      raf = requestAnimationFrame(loop);
    }
    const start = () => { if (live || reduce) return; live = true; last = performance.now(); raf = requestAnimationFrame(loop); };
    const stop = () => { live = false; cancelAnimationFrame(raf); };

    const onMsg = (e: Event) => {
      const out = (e as CustomEvent<{ out: boolean }>).detail?.out ?? false;
      if (dots.length < 8) dots.push({ b: (Math.random() * 3) | 0, t: 0, v: 0.55, out });
    };
    let vis = true;
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !document.hidden) start(); else stop(); });
    const onVis = () => { if (document.hidden) stop(); else if (vis) start(); };
    let rz = 0;
    const onResize = () => { clearTimeout(rz); rz = window.setTimeout(size, 140); };

    size();
    io.observe(hero);
    addEventListener(MSG_EVENT, onMsg);
    addEventListener(THEME_EVENT, size);
    addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      stop(); io.disconnect(); clearTimeout(rz);
      removeEventListener(MSG_EVENT, onMsg); removeEventListener(THEME_EVENT, size); removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas id="mark" ref={ref} aria-hidden="true" />;
}
