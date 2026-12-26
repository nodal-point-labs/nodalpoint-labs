"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

/** Runs only when asked: the same enquiry through a manual and an engineered path. */
export function Compare() {
  const c = site.featured.compare;
  const [frame, setFrame] = useState(-1);
  const [state, setState] = useState<"idle" | "running" | "done">("idle");
  const timers = useRef<number[]>([]);
  const clear = () => { timers.current.forEach(window.clearTimeout); timers.current = []; };
  useEffect(() => clear, []);

  function run() {
    clear(); setState("running"); setFrame(0);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, gap = reduce ? 200 : 950;
    [1, 2, 3].forEach((f) => timers.current.push(window.setTimeout(() => setFrame(f), f * gap)));
    timers.current.push(window.setTimeout(() => setState("done"), 3 * gap + 650));
  }

  const lane = (key: "manual" | "engineered") => {
    const l = c[key];
    return (
      <div className={`lane ${key}`}>
        <p className="mono lane-t"><b aria-hidden="true">{key === "manual" ? "×" : "↗"}</b>{l.title}</p>
        <ol>
          {l.steps.map((s, i) => {
            const ph = i + 1;
            return <li key={s} className={ph === frame ? "on" : ph < frame ? "done" : undefined}><span className="mono">{String(ph).padStart(2, "0")}</span>{s}</li>;
          })}
        </ol>
        <p className="lane-line">{l.line}</p>
      </div>
    );
  };

  return (
    <div className={state === "running" ? "compare running rv" : "compare rv"} aria-label="Comparison of manual and engineered customer workflows">
      <div className="cmp-head">
        <span className="mono">{c.head}</span>
        <button type="button" className="btn primary" onClick={run} disabled={state === "running"}>
          {state === "running" ? c.running : state === "done" ? `${c.replay} ↻` : `${c.run} ↗`}
        </button>
      </div>
      <div className="lanes">{lane("manual")}{lane("engineered")}</div>
      <p className="cmp-status" role="status"><i aria-hidden="true" />{frame < 0 ? c.idle : c.narration[frame]}</p>
    </div>
  );
}
