"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { SectionHead } from "./SectionHead";

const pad = (n: number) => String(n).padStart(2, "0");

/** Three solutions; each shows an example workflow the visitor steps through. Nothing plays on its own. */
export function Solutions() {
  const s = site.solutions, items = s.items;
  const [cur, setCur] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const it = items[cur], wf = it.workflow;

  const stop = () => { window.clearInterval(timer.current); timer.current = undefined; setPlaying(false); };
  useEffect(() => () => window.clearInterval(timer.current), []);

  function pick(i: number) { stop(); setCur(i); setStep(0); }
  function next() { stop(); setStep((v) => (v + 1) % 4); }
  function play() {
    if (playing) return stop();
    setStep(0); setPlaying(true);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = window.setInterval(() => {
      setStep((v) => { if (v >= 2) { window.clearInterval(timer.current); timer.current = undefined; setPlaying(false); } return Math.min(v + 1, 3); });
    }, reduce ? 300 : 1250);
  }

  return (
    <section className="solutions" id="solutions" aria-labelledby="solutions-h">
      <SectionHead id="solutions-h" eyebrow={s.eyebrow} title={s.title} sub={s.sub} />
      <div className="svc2 rv">
        <ol className="svc2-list" role="tablist" aria-label="Solutions">
          {items.map((x, i) => (
            <li key={x.id} className={i === cur ? "on" : undefined}>
              <button type="button" role="tab" aria-selected={i === cur} aria-controls="solution-panel" id={`sol-${x.id}`} onClick={() => pick(i)}>
                <span className="n">{pad(i + 1)}</span>
                <span className="t">{x.title}</span>
                <i />
              </button>
            </li>
          ))}
        </ol>
        <div className="svc2-view" id="solution-panel" role="tabpanel" aria-labelledby={`sol-${it.id}`}>
          <p className="sol-tag mono">{it.tag}</p>
          <p className="sol-body">{it.body}</p>

          <div className="wf">
            <div className="wf-head">
              <div>
                <p className="mono wf-k">Explore a possible workflow</p>
                <h3>{wf.title}</h3>
                <p className="wf-desc">{wf.desc}</p>
              </div>
              <div className="wf-ctl">
                <button type="button" className="btn" onClick={play} aria-label={playing ? "Pause workflow" : "Play workflow"}>{playing ? "Pause" : "Play"}</button>
                <button type="button" className="btn" onClick={next}>Next step →</button>
              </div>
            </div>
            <div className="wf-track" aria-hidden="true">
              <i style={{ width: `${(step / 3) * 100}%` }} />
              {wf.steps.map(([k], i) => <span key={k} className={i === step ? "cur" : i < step ? "done" : undefined}><b />{k}</span>)}
            </div>
            <ol className="wf-steps" aria-live="polite">
              {wf.steps.map(([k, t], i) => (
                <li key={k} className={i === step ? "on" : i < step ? "done" : undefined} aria-current={i === step ? "step" : undefined}>
                  <span className="mono">{pad(i + 1)}</span>
                  <div><p className="mono">{k}</p><p>{t}</p></div>
                </li>
              ))}
            </ol>
            <p className="wf-note mono">{s.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
