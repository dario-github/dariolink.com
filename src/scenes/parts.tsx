import { Children, type ReactNode } from "react";

/* Small charts made of HTML, so that their labels keep their size on a phone. */

export type Tone = "a" | "b" | "c" | "miss" | "seen" | "warn" | "plain";

/** Drawn marks, so that yes, no and unknown differ by shape as well as colour. */
export function Mark({ kind }: { kind: "yes" | "no" | "ask" }) {
  const d = { yes: "M3 8.6L6.7 12.2L13.2 4", no: "M4 4L12 12M12 4L4 12", ask: "M5 5.6C5 1.9 11 1.9 11 5.4C11 7.8 8 7.7 8 10.2M8 12.6V13.6" }[kind];
  return (
    <svg className="mark" data-kind={kind} viewBox="0 0 16 16" role="img" aria-label={{ yes: "是", no: "否", ask: "不知道" }[kind]}>
      <path d={d} fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

/** One square per case. */
export function Squares({ parts, label, cols = 25, size }: { parts: { n: number; tone: Tone }[]; label: string; cols?: number; size?: number }) {
  return (
    <div className="squares" role="img" aria-label={label} style={{ gridTemplateColumns: `repeat(${cols}, ${size ? `calc(${size}px * var(--square, 1))` : "1fr"})` }}>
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

/** Labels set under the part of the picture they belong to; `at` is the centre, in per cent of the width. */
export function Under({ items }: { items: { at: number; n?: ReactNode; t: ReactNode; bad?: boolean }[] }) {
  /* Half a label, in percent of a phone-wide drawing: names near an edge line up with it there. */
  const edge = (x: { at: number; t: ReactNode }) => { const half = typeof x.t === "string" ? x.t.length * 2 : 0; return x.at + half > 98 ? "end" : x.at - half < 2 ? "start" : undefined; };
  return <div className="under-art">{items.map((x, i) => <span key={i} data-bad={x.bad || undefined} data-edge={edge(x)} style={{ marginLeft: `${x.at}%` }}>{x.n !== undefined && <b>{x.n}</b>}{x.t}</span>)}</div>;
}
