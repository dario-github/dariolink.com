import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import ArticleList from "@/components/ArticleList";
import SiteNav from "@/components/SiteNav";
import { CV } from "@/data/cv";
import { pageMeta } from "@/data/meta";
import { UI } from "@/data/site";
import { GROUPS, WRITING, type ArticleMeta } from "@/data/writing";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const ui = UI[locale];
  return pageMeta({ locale, path: "/writing", title: `${ui.writingTitle}｜${CV[locale].name}`, description: ui.writingDescription });
}

export default async function Page({ params }: Props) {
  const locale = (await params).locale as Locale;
  const ui = UI[locale];
  const groups = (Object.keys(GROUPS) as ArticleMeta["group"][]).map((id) => ({ id, name: GROUPS[id][locale], articles: WRITING.filter((a) => a.group === id) }));
  return (
    <>
      <SiteNav locale={locale} current="writing" />
      <div className="shell">
        <nav className="toc" aria-label={CV[locale].labels.contents}>
          <p>{CV[locale].labels.contents}</p>
          <ol>{groups.map((g, i) => <li key={g.id}><a href={`#${g.id}`}><i>{i + 1}</i>{g.name}</a></li>)}</ol>
        </nav>
        <main className="paper" id="content">
          <header className="title">
            <h1>{ui.writingTitle}</h1>
            <p className="lead">{ui.writingLead}</p>
          </header>
          {groups.map((g, i) => (
            <section key={g.id} id={g.id}>
              <h2><i>{i + 1}</i>{g.name}{i === 0 && <a className="aside" href="/feed.xml">{ui.feed}</a>}</h2>
              <ArticleList locale={locale} articles={g.articles} />
            </section>
          ))}
        </main>
      </div>
    </>
  );
}
