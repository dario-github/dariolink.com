import type { Metadata } from "next";
import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { CheckerFigure, HijackFigure, MemoryFigure } from "@/components/Charts";
import { LayersFigure, LoopFigure } from "@/components/Figures";
import SiteNav from "@/components/SiteNav";
import { CV } from "@/data/cv";
import { pageMeta } from "@/data/meta";
import { RESEARCH, RESEARCH_TEXT, type Study } from "@/data/research";
import { UI } from "@/data/site";

type Props = { params: Promise<{ locale: string }> };

const FIGURES: Record<NonNullable<Study["figure"]>, (p: { locale: Locale; label: string }) => ReactNode> = {
  layers: LayersFigure, loop: LoopFigure, hijack: HijackFigure, checker: CheckerFigure, memory: MemoryFigure,
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  return pageMeta({ locale, path: "/research", title: `${UI[locale].research}｜${CV[locale].name}`, description: UI[locale].researchDescription });
}

export default async function Page({ params }: Props) {
  const locale = (await params).locale as Locale;
  const studies = RESEARCH[locale];
  const text = RESEARCH_TEXT[locale];
  const l = text.labels;
  const withFigure = studies.filter((s) => s.figure).map((s) => s.id);

  return (
    <>
      <SiteNav locale={locale} current="research" />
      <div className="shell">
        <nav className="toc" aria-label={CV[locale].labels.contents}>
          <p>{CV[locale].labels.contents}</p>
          <ol>
            {studies.map((s, i) => <li key={s.id}><a className="hang" href={`#${s.id}`}><i>{i + 1}</i>{s.title}</a></li>)}
          </ol>
        </nav>
        <main className="paper wm" id="content">
          <header className="title">
            <h1>{text.title}</h1>
            <p className="lead">{text.lead}</p>
          </header>
          {studies.map((s, i) => {
            const Figure = s.figure && FIGURES[s.figure];
            return (
              <section key={s.id} id={s.id}>
                <h2><i>{i + 1}</i><span>{s.title}</span><span className="aside">{s.period}</span></h2>
                <div className="study">
                  <div>
                    <p><b>{l.question}</b>{s.question}</p>
                    <p><b>{l.method}</b>{s.method}</p>
                  </div>
                  <div>
                    <p><b>{l.result}</b>{s.result}</p>
                    <p className="limits"><b>{l.limits}</b>{s.limits}</p>
                  </div>
                </div>
                {Figure && <Figure locale={locale} label={`${locale === "zh" ? "图" : "Fig."} ${withFigure.indexOf(s.id) + 1}`} />}
                <p className="links"><b>{l.links}</b>{s.links.map((k) => <a key={k.url} href={k.url}>{k.text}</a>)}</p>
              </section>
            );
          })}
          <footer><p>{CV[locale].labels.updated}</p></footer>
        </main>
      </div>
    </>
  );
}
