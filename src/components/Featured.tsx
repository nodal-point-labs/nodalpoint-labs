import { site } from "@/content/site";
import { Compare } from "./Compare";

const pad = (n: number) => String(n).padStart(2, "0");

/** The WhatsApp use case: when messages arrive, and one request through two paths. */
export function Featured() {
  const f = site.featured, [open, close] = f.day.open;
  const hours = Array.from({ length: 24 }, (_, h) => h);
  return (
    <section className="featured" id="whatsapp" aria-labelledby="featured-h">
      <div className="feat-grid">
        <div className="feat-copy rv">
          <p className="mono eyebrow">{f.eyebrow}</p>
          <h2 id="featured-h">{f.title}</h2>
          <p>{f.body}</p>
        </div>
        <Compare />
      </div>
      <figure className="day rv" aria-label={`A day from 00:00 to 23:00: your team is in ${pad(open)}:00 to ${pad(close)}:00; messages keep arriving the other hours`}>
        <div className="day-bar" aria-hidden="true">
          {hours.map((h) => <div key={h} className={h >= open && h < close ? "on" : "off"} style={{ transitionDelay: `${h * 25}ms` }} />)}
        </div>
        <div className="day-axis" aria-hidden="true">{hours.map((h) => <span key={h}>{pad(h)}</span>)}</div>
        <figcaption className="day-key mono">
          <span><i className="k-on" />{f.day.keyOpen}</span>
          <span className="sig"><i className="k-off" />{f.day.keyOff}</span>
        </figcaption>
      </figure>
    </section>
  );
}
