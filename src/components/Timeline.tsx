import type { Locale } from "@/i18n/config";
import { CV } from "@/data/cv";

export default function Timeline({ locale }: { locale: Locale }) {
  const cv = CV[locale];
  const t = cv.labels;
  return (
    <>
      <p className="caption"><b>{locale === "zh" ? "表" : "Table"} 1</b>{t.table1}</p>
      <div className="scroll" tabIndex={0} role="region" aria-label={t.table1}>
        <table>
          <thead>
            <tr><th>{t.period}</th><th>{t.org}</th><th>{t.role}</th><th>{t.focus}</th><th>{t.outcome}</th></tr>
          </thead>
          <tbody>
            {cv.timeline.map((r) => (
              <tr key={r.period}>
                <td className="nowrap">{r.period}</td>
                <td>{r.org}{r.note && <small>{r.note}</small>}</td>
                <td>{r.role}</td>
                <td>{r.focus}</td>
                <td>{r.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
