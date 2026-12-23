import type { CSSProperties } from "react";
import type { Locale } from "@/i18n/config";
import { CV } from "@/data/cv";

/** Projects in rows, stages of the work in columns. On a phone each project becomes a short list. */
export default function Breadth({ locale, label }: { locale: Locale; label: string }) {
  const { caption, heads, rows } = CV[locale].breadth;
  return (
    <figure className="breadth wm">
      <div role="table" aria-label={caption}>
        <div role="row" className="heads"><span role="columnheader" />{heads.map((h) => <span key={h} role="columnheader">{h}</span>)}</div>
        {rows.map((r) => {
          let at = 0;
          return (
            <div role="row" key={r.name}>
              <b role="rowheader">{r.name}<small>{r.org}</small></b>
              {r.cells.map((c) => {
                const span = c.span ?? 1;
                const stage = heads.slice(at, (at += span)).join(locale === "zh" ? "、" : ", ");
                return <span key={c.t} role="cell" aria-colspan={span} data-stage={stage} style={{ "--span": span } as CSSProperties}>{c.t}</span>;
              })}
            </div>
          );
        })}
      </div>
      <figcaption><b>{label}</b>{caption}</figcaption>
    </figure>
  );
}
