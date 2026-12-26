import { site } from "@/content/site";
import { SectionHead } from "./SectionHead";

export function Approach() {
  const a = site.approach;
  return (
    <section className="approach" id="approach" aria-labelledby="approach-h">
      <SectionHead id="approach-h" eyebrow={a.eyebrow} title={a.title} sub={a.sub} />
      <ol className="steps4 rv">
        {a.steps.map((s, i) => (
          <li key={s.k}>
            <p className="mono">{String(i + 1).padStart(2, "0")} / {s.k}</p>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>
      <div className="values rv">
        {a.values.map((v) => <div key={v.title}><h4>{v.title}</h4><p>{v.body}</p></div>)}
      </div>
    </section>
  );
}
