import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { CV, EMAIL, GITHUB, LINKEDIN, PDF, TEXT, type Row } from "@/data/cv";
import Contact from "@/components/Contact";
import { LayersFigure, LoopFigure } from "@/components/Figures";
import Projects from "@/components/Projects";
import SiteNav from "@/components/SiteNav";
import Timeline from "@/components/Timeline";

const REF = /(\[\d\])/;

/** Turns "[1]" into a link to the matching entry in the project list. */
function withRefs(text: string): ReactNode {
  return text.split(REF).map((part, i) =>
    REF.test(part) ? <a key={i} href={`#ref-${part.slice(1, -1)}`}>{part}</a> : part,
  );
}

function Rows({ rows, labels, title }: { rows: Row[]; labels: { problem: string; design: string; result: string }; title: string }) {
  return (
    <div className="rows" role="table" aria-label={title}>
      <div className={title ? "row head" : "row head quiet"} role="row">
        <span role="columnheader">{title}</span>
        <span role="columnheader">{labels.problem}</span>
        <span role="columnheader">{labels.design}</span>
        <span role="columnheader">{labels.result}</span>
      </div>
      {rows.map((row) => (
        <div className="row" role="row" key={row.name}>
          <b role="rowheader">{row.name}</b>
          <p role="cell" data-label={labels.problem}>{row.problem}</p>
          <p role="cell" data-label={labels.design}>{row.design}</p>
          <p role="cell" className="result" data-label={labels.result}>{withRefs(row.result)}</p>
        </div>
      ))}
    </div>
  );
}

/** The full résumé. */
export default function Paper({ locale }: { locale: Locale }) {
  const cv = CV[locale];
  const t = cv.labels;
  const zh = locale === "zh";
  const fig = zh ? "图" : "Fig.";

  return (
    <>
      <SiteNav locale={locale} current="cv" />
      <div className="shell">
        <nav className="toc" aria-label={t.contents}>
          <p>{t.contents}</p>
          <ol>
            <li><a href="#abstract">{t.abstract}</a></li>
            <li>
              <a href="#work"><i>1</i>{t.work}</a>
              <ol>
                {cv.employers.map((e, i) => (
                  <li key={e.id}><a href={`#${e.id}`}><i>1.{i + 1}</i>{e.org}</a></li>
                ))}
              </ol>
            </li>
            <li><a href="#projects"><i>2</i>{t.oss}</a></li>
            <li><a href="#contact"><i>3</i>{t.contact}</a></li>
          </ol>
        </nav>

        <main className="paper" id="content">
          <header className="title">
            <h1>{cv.name}</h1>
            <p className="role">{cv.title}</p>
            <p className="byline">
              <span lang={zh ? "en" : "zh-CN"}>{cv.altName}</span>
              <span>{cv.city}</span>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <a href={GITHUB}>GitHub</a>
              <a href={LINKEDIN}>LinkedIn</a>
            </p>
            <p className="byline tools">
              <a href={PDF}>{t.pdf}</a>
              <a href={TEXT}>{t.text}</a>
            </p>
          </header>

          <section id="abstract" className="abstract">
            <p><b>{t.abstract}</b>{cv.abstract}</p>
            <p><b>{t.keywords}</b>{cv.keywords}</p>
          </section>

          <Timeline locale={locale} />

          <section id="work">
            <h2><i>1</i>{t.work}</h2>
            {cv.employers.map((e, i) => (
              <section key={e.id} id={e.id}>
                <h3>
                  <i>1.{i + 1}</i>
                  <span>{e.org}</span>
                  <span className="post">{e.role}</span>
                  <span className="when">{e.note}{zh ? "　" : ", "}{e.period}</span>
                </h3>
                {e.summary && <p className="summary">{e.summary}</p>}
                {e.blocks.map((b) => (
                  <div key={b.title || e.id}>
                    <Rows rows={b.rows} labels={t} title={b.title} />
                    {b.figure === "layers" && <LayersFigure locale={locale} label={`${fig} 1`} />}
                    {b.figure === "loop" && <LoopFigure locale={locale} label={`${fig} 2`} />}
                  </div>
                ))}
              </section>
            ))}
          </section>

          <section id="projects">
            <h2><i>2</i>{t.oss}<a className="aside" href={GITHUB}>github.com/dario-github</a></h2>
            <Projects locale={locale} />
          </section>

          <section id="contact">
            <h2><i>3</i>{t.contact}</h2>
            <Contact locale={locale} />
          </section>

          <footer>
            <p>{t.textNote}{zh ? "" : " "}<a href={TEXT}>dariolink.com/resume.md</a></p>
            <p>{t.updated}</p>
          </footer>
        </main>
      </div>
    </>
  );
}
