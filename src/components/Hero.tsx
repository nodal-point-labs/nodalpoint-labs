import { site } from "@/content/site";
import { Arrow } from "./Logo";
import { HeroMark } from "./HeroMark";

export function Hero() {
  const h = site.hero;
  return (
    <section className="hero" id="top" aria-label="Introduction">
      <HeroMark />
      <div className="hero-copy">
        <p className="mono eyebrow">{h.eyebrow}</p>
        <h1 aria-label={h.lines.map((l) => l.text).join(" ") + "."}>
          {h.lines.map((l) => (
            <span className={l.dim ? "ln dim" : "ln"} key={l.text} aria-hidden="true">
              <span>{l.text}{l.dot && <span className="dot">.</span>}</span>
            </span>
          ))}
        </h1>
        <p className="hero-sub">{h.sub}</p>
        <div className="btns">
          <a className="btn primary" href={h.primary.href}>{h.primary.label}<Arrow /></a>
          <a className="btn" href={h.secondary.href}>{h.secondary.label}</a>
        </div>
        <p className="hero-foot mono"><i aria-hidden="true" />{h.footnote}</p>
      </div>
    </section>
  );
}
