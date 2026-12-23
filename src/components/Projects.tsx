import type { Locale } from "@/i18n/config";
import { CV } from "@/data/cv";

export default function Projects({ locale }: { locale: Locale }) {
  const cv = CV[locale];
  const t = cv.labels;
  return (
    <div className="rows refs" role="table" aria-label={t.oss}>
      <div className="row head" role="row">
        <span role="columnheader">{t.project}</span>
        <span role="columnheader">{t.what}</span>
        <span role="columnheader">{t.selfTest}</span>
      </div>
      {cv.projects.map((p, i) => (
        <div className="row" role="row" key={p.name} id={`ref-${i + 1}`}>
          <b role="rowheader"><i>[{i + 1}]</i><a href={p.url}>{p.name}</a></b>
          <p role="cell">{p.what}</p>
          <p role="cell" className="result">{p.result}</p>
        </div>
      ))}
    </div>
  );
}
