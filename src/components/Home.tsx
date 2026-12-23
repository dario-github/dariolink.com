import type { Locale } from "@/i18n/config";
import { CV, EMAIL, GITHUB, LINKEDIN, PDF, TEXT } from "@/data/cv";
import { RESEARCH } from "@/data/research";
import { FEATURED, UI } from "@/data/site";
import { WRITING } from "@/data/writing";
import ArticleList from "@/components/ArticleList";
import Range from "@/scenes/Range";
import Contact from "@/components/Contact";
import { LayersFigure } from "@/components/Figures";
import Projects from "@/components/Projects";
import SiteNav from "@/components/SiteNav";
import Timeline from "@/components/Timeline";

/** A one-page introduction. The details live on the research, writing and résumé pages. */
export default function Home({ locale }: { locale: Locale }) {
  const cv = CV[locale];
  const t = cv.labels;
  const ui = UI[locale];
  const zh = locale === "zh";
  const featured = FEATURED.map((slug) => WRITING.find((a) => a.slug === slug)!);

  return (
    <>
      <SiteNav locale={locale} current="home" />
      <div className="shell">
        <nav className="toc" aria-label={t.contents}>
          <p>{t.contents}</p>
          <ol>
            <li><a href="#abstract">{t.abstract}</a></li>
            <li><a href="#research"><i>1</i>{ui.research}</a></li>
            <li><a href="#writing"><i>2</i>{ui.writing}</a></li>
            <li><a href="#projects"><i>3</i>{t.oss}</a></li>
            <li><a href="#contact"><i>4</i>{t.contact}</a></li>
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
            <p className="doors">
              <a href={PDF}>{t.pdf}</a>
              <a href={`/${locale}/cv`}>{ui.fullCv}</a>
              <a href={`/${locale}/writing`}>{zh ? "看文章" : "Articles"}</a>
            </p>
          </header>

          <section id="abstract" className="abstract">
            <p><b>{t.abstract}</b>{cv.abstract}</p>
          </section>

          <Range locale={locale} label={`${zh ? "图" : "Fig."} 1`} />
          <Timeline locale={locale} />

          <section id="research">
            <h2><i>1</i>{ui.research}<a className="aside" href={`/${locale}/research`}>{ui.allResearch}</a></h2>
            <ol className="list">
              {RESEARCH[locale].map((s) => (
                <li key={s.id}>
                  <span className="date">{s.period}</span>
                  <b><a href={`/${locale}/research#${s.id}`}>{s.title}</a></b>
                  <p>{s.finding}</p>
                </li>
              ))}
            </ol>
            <div className="wm"><LayersFigure locale={locale} label={`${zh ? "图" : "Fig."} 2`} /></div>
          </section>

          <section id="writing">
            <h2><i>2</i>{ui.writing}<a className="aside" href={`/${locale}/writing`}>{ui.allWriting(WRITING.length)}</a></h2>
            <ArticleList locale={locale} articles={featured} />
          </section>

          <section id="projects">
            <h2><i>3</i>{t.oss}<a className="aside" href={GITHUB}>github.com/dario-github</a></h2>
            <Projects locale={locale} />
          </section>

          <section id="contact">
            <h2><i>4</i>{t.contact}</h2>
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
