import { site } from "@/content/site";

export function Principles() {
  const p = site.principles;
  return (
    <section className="principles" id="principles" aria-labelledby="principles-h">
      <div className="pr-grid">
        <div className="rv">
          <p className="mono eyebrow">{p.eyebrow}</p>
          <h2 id="principles-h">{p.title}</h2>
          <p className="pr-body">{p.body}</p>
          <p className="hero-foot mono"><i aria-hidden="true" />{p.footnote}</p>
        </div>
        <ol className="pr-list rv">
          {p.items.map((x, i) => (
            <li key={x.title}><span className="mono">{String(i + 1).padStart(2, "0")}</span><div><h3>{x.title}</h3><p>{x.body}</p></div></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
