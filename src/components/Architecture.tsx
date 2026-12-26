"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { SectionHead } from "./SectionHead";

/** Six roles in a typical workflow. Select a node to read its role; its connections light up. */
export function Architecture() {
  const s = site.systems, nodes = s.nodes;
  const [sel, setSel] = useState(s.initial);
  const i = nodes.findIndex((n) => n.id === sel), n = nodes[i];
  const pos = Object.fromEntries(nodes.map((x) => [x.id, x]));

  return (
    <section className="systems" id="systems" aria-labelledby="systems-h">
      <SectionHead id="systems-h" eyebrow={s.eyebrow} title={s.lead} rest={s.rest} sub={s.body} />
      <div className="sys-grid rv">
        <div className="sys-read" aria-live="polite" aria-atomic="true">
          <p className="mono">{String(i + 1).padStart(2, "0")} / {String(nodes.length).padStart(2, "0")}</p>
          <h3>{n.name}</h3>
          <p>{n.desc}</p>
          <p className="sys-tip mono">↗ {s.tip}</p>
        </div>
        <div className="sys-vis">
          <div className="sys-bar mono"><span>{s.head[0]}</span><span>{s.head[1]}</span></div>
          <div className="sys-canvas">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <g className="sys-lines">
              {s.links.map(([a, b]) => (
                <line key={a + b} x1={pos[a].x} y1={pos[a].y} x2={pos[b].x} y2={pos[b].y}
                  className={a === sel || b === sel ? "lit" : undefined} vectorEffect="non-scaling-stroke" />
              ))}
              </g>
            </svg>
            {nodes.map((x, k) => (
              <button key={x.id} type="button" className={x.id === sel ? "node on" : "node"} style={{ "--x": x.x, "--y": x.y } as React.CSSProperties}
                aria-pressed={x.id === sel} onClick={() => setSel(x.id)}>
                <span className="mono">{String(k + 1).padStart(2, "0")}</span>
                <b>{x.name}</b>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
