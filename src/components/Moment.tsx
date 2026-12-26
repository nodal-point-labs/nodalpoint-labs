"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { THEME_EVENT } from "./Chrome";

type Path = { sx: number; sy: number; cx: number; cy: number };
type Part = { p: Path; t: number; v: number; out: boolean };

const FG = "232,233,238", SG = "91,108,255", BG = "#06070a";
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const sm = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const pad = (n: number) => String(n).padStart(2, "0");

/** Pinned dark scene: messages converge on one point as you scroll, then the point opens into the next section. */
export function Moment() {
  const m = site.moment;
  const sec = useRef<HTMLElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const clk = useRef<HTMLElement>(null);
  const lines = useRef<(HTMLParagraphElement | null)[]>([]);

  useEffect(() => {
    const mo = sec.current!, c = cv.current!, x = c.getContext("2d")!, stage = c.parentElement!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, D = 1, N = { x: 0, y: 0 }, paths: Path[] = [], parts: Part[] = [], pulses: { r: number; a: number }[] = [];
    let prog = 0, live = false, last = 0, acc = 0, raf = 0, wipeCol = "#ffffff", wipeOn = true;

    const lum = (col: string) => {
      const mm = col.match(/^#([0-9a-f]{6})$/i); if (!mm) return 1;
      const n = parseInt(mm[1], 16); return (((n >> 16) & 255) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114) / 255;
    };
    function size() {
      D = Math.min(devicePixelRatio || 1, 2); W = stage.clientWidth; H = stage.clientHeight;
      c.width = W * D; c.height = H * D;
      const wide = W > 900;
      N = wide ? { x: W * 0.68, y: H * 0.45 } : { x: W * 0.5, y: H * 0.36 };
      const R = Math.hypot(W, H) * 0.78, n = wide ? 160 : 96;
      paths = [];
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + (Math.random() - 0.5) * 0.05;
        const sx = N.x + Math.cos(a) * R, sy = N.y + Math.sin(a) * R;
        const len = Math.hypot(sx - N.x, sy - N.y), off = (Math.random() - 0.5) * len * 0.5;
        paths.push({ sx, sy, cx: (sx + N.x) / 2 + (-(sy - N.y) / len) * off, cy: (sy + N.y) / 2 + ((sx - N.x) / len) * off });
      }
      wipeCol = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#ffffff";
      wipeOn = lum(wipeCol) > 0.5;
      if (reduce) staticFrame(); else paint(0, performance.now());
    }
    const bez = (p: Path, t: number) => { const u = 1 - t; return [u * u * p.sx + 2 * u * t * p.cx + t * t * N.x, u * u * p.sy + 2 * u * t * p.cy + t * t * N.y]; };
    const pick = () => paths[(Math.random() * paths.length) | 0];
    const spawn = (s: number) => parts.push({ p: pick(), t: 0, v: 0.3 + Math.random() * 0.2 + s * 0.3, out: false });
    function drawPart(q: Part) {
      const seg = 5, len = q.out ? 0.14 : 0.12;
      for (let i = 0; i < seg; i++) {
        let t0 = q.t - (len * (i + 1)) / seg, t1 = q.t - (len * i) / seg;
        if (t0 < 0 || t1 > 1) continue;
        if (q.out) { t0 = 1 - t0; t1 = 1 - t1; }
        const [x0, y0] = bez(q.p, t0), [x1, y1] = bez(q.p, t1), a = 1 - i / seg;
        x.strokeStyle = q.out ? `rgba(${SG},${a})` : `rgba(${FG},${a * 0.75})`;
        x.lineWidth = q.out ? 1.5 : 1.1;
        x.beginPath(); x.moveTo(x0, y0); x.lineTo(x1, y1); x.stroke();
      }
      const tt = clamp(q.t, 0, 1), [hx, hy] = bez(q.p, q.out ? 1 - tt : tt);
      x.fillStyle = q.out ? `rgb(${SG})` : `rgb(${FG})`;
      x.beginPath(); x.arc(hx, hy, q.out ? 2 : 1.6, 0, Math.PI * 2); x.fill();
    }
    function paint(dt: number, now: number) {
      const s = sm(0.04, 0.7, prog);
      x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = BG; x.fillRect(0, 0, c.width, c.height);
      x.setTransform(D, 0, 0, D, 0, 0);
      x.lineWidth = 1; x.strokeStyle = `rgba(${FG},.016)`;
      x.beginPath(); paths.forEach((p) => { x.moveTo(p.sx, p.sy); x.quadraticCurveTo(p.cx, p.cy, N.x, N.y); }); x.stroke();
      for (let i = parts.length - 1; i >= 0; i--) {
        const q = parts[i]; q.t += q.v * dt;
        if (q.t >= 1.14) {
          parts.splice(i, 1);
          if (!q.out) {
            if (pulses.length < 16) pulses.push({ r: 12 + 16 * s, a: 0.6 });
            if (Math.random() < 0.85) parts.push({ p: pick(), t: 0, v: q.v * 1.25, out: true });
          }
          continue;
        }
        drawPart(q);
      }
      const GR = 80 + 150 * s, g = x.createRadialGradient(N.x, N.y, 0, N.x, N.y, GR);
      g.addColorStop(0, `rgba(${SG},${0.35 + 0.25 * s})`); g.addColorStop(0.3, `rgba(${SG},${0.08 + 0.08 * s})`); g.addColorStop(1, `rgba(${SG},0)`);
      x.fillStyle = g; x.beginPath(); x.arc(N.x, N.y, GR, 0, Math.PI * 2); x.fill();
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i]; p.r += 110 * dt; p.a -= 1.1 * dt;
        if (p.a <= 0) { pulses.splice(i, 1); continue; }
        x.strokeStyle = `rgba(${SG},${p.a})`; x.lineWidth = 1; x.beginPath(); x.arc(N.x, N.y, p.r, 0, Math.PI * 2); x.stroke();
      }
      const core = 4.5 + 9 * s;
      x.fillStyle = "#fff"; x.beginPath(); x.arc(N.x, N.y, core + Math.sin(now / 420) * 0.6, 0, Math.PI * 2); x.fill();
      x.strokeStyle = `rgb(${SG})`; x.lineWidth = 1.5; x.beginPath(); x.arc(N.x, N.y, core * 2.3, 0, Math.PI * 2); x.stroke();
      const w = sm(0.84, 1, prog);
      if (w > 0 && wipeOn) {
        x.fillStyle = wipeCol; x.beginPath();
        x.arc(N.x, N.y, Math.max(0.01, w * w * Math.hypot(W, H) * 1.02), 0, Math.PI * 2); x.fill();
      }
    }
    function loop(now: number) {
      if (!live) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
      acc += dt * (2 + 30 * sm(0.04, 0.7, prog));
      while (acc > 1) { acc--; spawn(sm(0.04, 0.7, prog)); }
      paint(dt, now);
      raf = requestAnimationFrame(loop);
    }
    function staticFrame() {
      prog = 0.6; parts = [];
      for (let i = 0; i < 70; i++) { spawn(0.6); const q = parts[parts.length - 1]; q.t = Math.random() * 0.95; if (i % 3 === 0) q.out = true; }
      paint(0, 0);
      lines.current.forEach((l) => l?.classList.add("on"));
    }
    function onScroll() {
      if (reduce) return;
      const r = mo.getBoundingClientRect();
      prog = clamp(-r.top / Math.max(1, r.height - innerHeight), 0, 1);
      lines.current.forEach((l, i) => l?.classList.toggle("on", prog >= m.lines[i].at));
      mo.classList.toggle("wipe", prog > 0.86 && wipeOn);
      const mins = (18 * 60 + Math.round(prog * 15 * 60)) % 1440;
      if (clk.current) clk.current.textContent = `${pad((mins / 60) | 0)}:${pad(mins % 60)}`;
    }
    const start = () => { if (live || reduce) return; live = true; last = performance.now(); raf = requestAnimationFrame(loop); };
    const stop = () => { live = false; cancelAnimationFrame(raf); };
    let vis = false;
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !document.hidden) start(); else stop(); });
    const onVis = () => { if (document.hidden) stop(); else if (vis) start(); };
    let rz = 0;
    const onResize = () => { clearTimeout(rz); rz = window.setTimeout(() => { size(); onScroll(); }, 140); };

    size(); onScroll();
    io.observe(mo);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onResize);
    addEventListener(THEME_EVENT, size);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      stop(); io.disconnect(); clearTimeout(rz);
      removeEventListener("scroll", onScroll); removeEventListener("resize", onResize); removeEventListener(THEME_EVENT, size);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [m]);

  return (
    <section className="moment dk" id="moment" ref={sec} aria-label="Every message meets at one point">
      <div className="m-stage">
        <canvas id="mnet" ref={cv} aria-hidden="true" />
        <div className="m-hud mono"><span>{m.hud}</span><span>{m.clockLabel} <b ref={clk}>18:00</b></span></div>
        <div className="m-lines">
          {m.lines.map((l, i) => (
            <p key={l.text} ref={(el) => { lines.current[i] = el; }} className={l.big ? "m-l big" : "m-l"}>
              {l.text}{l.big && <span className="dot">.</span>}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
