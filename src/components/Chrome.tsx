"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { LogoMark } from "./Logo";

/** Fires after the theme changes so canvases can re-read colours. */
export const THEME_EVENT = "np:theme";

type Theme = "light" | "dark";

function currentTheme(): Theme {
  const set = document.documentElement.dataset.theme;
  if (set === "light" || set === "dark") return set;
  return matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export function Chrome() {
  const bar = useRef<HTMLElement>(null);
  const idx = useRef<HTMLElement>(null);
  const blk = useRef<HTMLAnchorElement>(null);
  const [theme, setTheme] = useState<Theme | null>(null);
  const [active, setActive] = useState(-1);
  const [menu, setMenu] = useState(false);

  // Theme: follow the system until the visitor picks one.
  useEffect(() => {
    setTheme(currentTheme());
    const mq = matchMedia("(prefers-color-scheme: light)");
    const onSys = () => {
      if (!document.documentElement.dataset.theme) { setTheme(currentTheme()); dispatchEvent(new Event(THEME_EVENT)); }
    };
    mq.addEventListener("change", onSys);
    return () => mq.removeEventListener("change", onSys);
  }, []);

  function toggleTheme() {
    const next: Theme = currentTheme() === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("np-theme", next); } catch {}
    setTheme(next);
    dispatchEvent(new Event(THEME_EVENT));
  }

  // Intro + reveal-on-scroll for every .rv element.
  useEffect(() => {
    const root = document.documentElement;
    const t = setTimeout(() => root.classList.add("ready"), 120);
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));
    return () => { clearTimeout(t); io.disconnect(); };
  }, []);

  // Scroll: bar + index tone over dark sections, active index item, colour block hide near the form.
  useEffect(() => {
    const ids = site.index.map((i) => i.id);
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = innerHeight, mid = vh * 0.45;
      const moment = document.getElementById("moment");
      const darks = [...document.querySelectorAll<HTMLElement>(".contact,body > footer")];

      let barDark = false;
      if (moment) {
        const r = moment.getBoundingClientRect();
        const prog = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
        if (r.top <= 30 && r.bottom > 30 && prog < 0.9) barDark = true;
        idx.current?.classList.toggle("away", r.top < mid && r.bottom > mid);
      }
      if (!barDark) barDark = darks.some((d) => { const r = d.getBoundingClientRect(); return r.top <= 30 && r.bottom > 30; });
      bar.current?.classList.toggle("ondk", barDark);
      idx.current?.classList.toggle("ondk", darks.some((d) => { const r = d.getBoundingClientRect(); return r.top <= mid && r.bottom > mid; }));

      let on = -1;
      ids.forEach((id, i) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < mid) on = i; });
      setActive(on);

      const contact = document.getElementById("contact");
      if (contact) blk.current?.classList.toggle("hide", contact.getBoundingClientRect().top < vh * 0.85);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <header className="bar" ref={bar}>
        <a className="mark" href="#top" aria-label={`${site.full}, back to top`}>
          <LogoMark />
          <span>{site.name} <span className="lab">{site.suffix}</span></span>
        </a>
        <div className="bar-r">
          <button className="theme mono" type="button" onClick={toggleTheme} aria-label="Switch colour theme">
            <svg viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="6" fill="none" stroke="currentColor" /><path d="M7 1a6 6 0 010 12z" fill="currentColor" /></svg>
            <span>{theme === null ? " " : theme === "light" ? "Dark" : "Light"}</span>
          </button>
          <nav className="nav mono" aria-label="Main">
            {site.nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          </nav>
          <button className="menu-btn mono" type="button" aria-expanded={menu} aria-controls="mmenu" onClick={() => setMenu((m) => !m)}>
            {menu ? "Close" : "Menu"}
          </button>
        </div>
        <nav className={menu ? "mmenu open" : "mmenu"} id="mmenu" aria-label="Sections">
          {site.index.map((s, i) => (
            <a key={s.id} href={`#${s.id}`} onClick={() => setMenu(false)}><span className="mono">{String(i + 1).padStart(2, "0")}</span>{s.label}</a>
          ))}
        </nav>
      </header>

      <nav className="idx" ref={idx} aria-label="Sections">
        <ol>
          {site.index.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className={i === active ? "on" : undefined} aria-current={i === active ? "true" : undefined}>
                <span>{String(i + 1).padStart(2, "0")}</span>{s.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <a className="blk" ref={blk} href="#contact">
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true"><path d="M0 10H19M19 1V19" /></svg>
        <span>{site.cta}</span>
      </a>
    </>
  );
}
