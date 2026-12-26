export function SectionHead({ id, eyebrow, title, rest, sub }: { id: string; eyebrow: string; title: string; rest?: string; sub?: string }) {
  return (
    <div className="shead rv">
      <div>
        <p className="mono eyebrow">{eyebrow}</p>
        <h2 id={id}>{title}{rest && <> <span>{rest}</span></>}</h2>
      </div>
      {sub && <p className="shead-sub">{sub}</p>}
    </div>
  );
}
