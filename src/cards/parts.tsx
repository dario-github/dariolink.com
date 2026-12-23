import { Children, type CSSProperties, type ReactNode } from "react";

/* Building blocks for the article cards. Everything is HTML first, so labels keep their size on a phone. */

export type Tone = "a" | "b" | "c" | "miss" | "seen" | "warn" | "plain";

/** One block: a sentence that states the point, a figure, and a short note. */
export function Panel({ title, wide, note, children }: { title: string; wide?: boolean; note?: ReactNode; children: ReactNode }) {
  return (
    <section className={wide ? "panel wide" : "panel"}>
      <h2>{title}</h2>
      <div className="view">{children}</div>
      {note && <p className="note">{note}</p>}
    </section>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 26 12" aria-hidden="true">
      <path d="M0 6H22M17 1.5L23.5 6L17 10.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** Drawn marks, so that yes, no and unknown differ by shape as well as colour. */
export function Mark({ kind }: { kind: "yes" | "no" | "ask" }) {
  const d = { yes: "M3 8.6L6.7 12.2L13.2 4", no: "M4 4L12 12M12 4L4 12", ask: "M5 5.6C5 1.9 11 1.9 11 5.4C11 7.8 8 7.7 8 10.2M8 12.6V13.6" }[kind];
  return (
    <svg className="mark" data-kind={kind} viewBox="0 0 16 16" role="img" aria-label={{ yes: "是", no: "否", ask: "不知道" }[kind]}>
      <path d={d} fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export interface Step { t: ReactNode; d?: ReactNode; tone?: Tone }

function Box({ t, d, tone = "plain" }: Step) {
  return <div className="box" data-tone={tone}><b>{t}</b>{d && <span>{d}</span>}</div>;
}

/** Boxes joined by arrows. A nested list puts several boxes in the same position. */
export function Flow({ steps, down }: { steps: (Step | Step[])[]; down?: boolean }) {
  return (
    <div className={down ? "flow down" : "flow"}>
      {steps.map((s, i) => (
        <div className="step" key={i}>
          {i > 0 && <Arrow />}
          <div className="boxes">{(Array.isArray(s) ? s : [s]).map((b, j) => <Box key={j} {...b} />)}</div>
        </div>
      ))}
    </div>
  );
}

/** One square per case. */
export function Squares({ parts, label, cols = 25, size }: { parts: { n: number; tone: Tone }[]; label: string; cols?: number; size?: number }) {
  return (
    <div className="squares" role="img" aria-label={label} style={{ gridTemplateColumns: `repeat(${cols}, ${size ? `${size}px` : "1fr"})` }}>
      {parts.flatMap((p, i) => Array.from({ length: p.n }, (_, j) => <i key={`${i}-${j}`} data-tone={p.tone} />))}
    </div>
  );
}

/** Key figures, set like a table row. */
export function Numbers({ items }: { items: [value: string, label: string][] }) {
  return <dl className="numbers">{items.map(([n, l]) => <div key={l}><dt>{n}</dt><dd>{l}</dd></div>)}</dl>;
}

export function Bars({ rows, max, unit = "" }: { rows: { name: string; value: number; tone?: Tone; text?: string }[]; max: number; unit?: string }) {
  return (
    <div className="bars">
      {rows.map((r) => (
        <div className="line" key={r.name}>
          <span>{r.name}</span>
          <span className="bar"><i data-tone={r.tone ?? "c"} style={{ width: `${(r.value / max) * 100}%` }} /></span>
          <b>{r.text ?? `${r.value}${unit}`}</b>
        </div>
      ))}
    </div>
  );
}

/** A small ruled table. The first row is the heading, the first column names the row. */
export function Table({ rows, fit }: { rows: ReactNode[][]; fit?: boolean }) {
  const [head, ...body] = rows;
  return (
    <table className={fit ? "cells fit" : "cells"}>
      <thead><tr>{head.map((c, i) => <th key={i} scope="col">{c}</th>)}</tr></thead>
      <tbody>{body.map((r, i) => <tr key={i}>{r.map((c, j) => (j ? <td key={j}>{c}</td> : <th key={j} scope="row">{c}</th>))}</tr>)}</tbody>
    </table>
  );
}

export function Key({ items }: { items: [tone: Tone, text: string][] }) {
  return <ul className="key">{items.map(([tone, text]) => <li key={text}><i data-tone={tone} />{text}</li>)}</ul>;
}

/** Things said, by whom. */
export function Say({ lines }: { lines: { who: ReactNode; text: ReactNode; tone?: Tone; side?: "right" }[] }) {
  return (
    <ol className="say">
      {lines.map((l, i) => <li key={i} data-side={l.side}><b>{l.who}</b><p data-tone={l.tone ?? "plain"}>{l.text}</p></li>)}
    </ol>
  );
}

/** Several short flows with aligned columns, under shared headings. */
export function Lanes({ heads, rows, cols }: { heads: string[]; rows: Step[][]; cols?: string }) {
  return (
    <div className="lanes" data-named={cols ? true : undefined} style={{ "--cols": cols ?? `repeat(${heads.length}, minmax(0, 1fr))` } as CSSProperties}>
      <div className="lane heads">{heads.map((h) => <span key={h || "name"}>{h}</span>)}</div>
      {rows.map((r, i) => (
        <div className="lane" key={i}>{r.map((b, j) => <div className="step" key={j}>{j > 0 && <Arrow />}<div className="boxes"><Box {...b} /></div></div>)}</div>
      ))}
    </div>
  );
}

/** One bar cut into parts by share. */
export function Strip({ parts, name, total }: { parts: { n: number; tone: Tone; t?: ReactNode; cut?: boolean }[]; name?: ReactNode; total?: number }) {
  const sum = parts.reduce((s, p) => s + p.n, 0);
  return (
    <div className="strip">
      {name && <p>{name}</p>}
      <div style={{ width: `${(sum / (total ?? sum)) * 100}%`, gridTemplateColumns: parts.map((p) => `minmax(0, ${p.n}fr)`).join(" ") }}>
        {parts.map((p, i) => <span key={i} data-tone={p.tone} data-cut={p.cut || undefined}>{p.t}</span>)}
      </div>
    </div>
  );
}

/** A context window drawn as lines of text. Blue lines matter now, grey ones do not. */
export function Lines({ widths, lit, label }: { widths: number; lit: number[]; label: string }) {
  return (
    <div className="lines" role="img" aria-label={label}>
      {Array.from({ length: widths }, (_, i) => <i key={i} data-on={lit.includes(i) || undefined} style={{ width: `${58 + ((i * 37) % 42)}%` }} />)}
    </div>
  );
}

/** Figures side by side; one under another on a phone. */
export function Pair({ children }: { children: ReactNode }) {
  return <div className="pair">{Children.map(children, (c) => <div>{c}</div>)}</div>;
}
