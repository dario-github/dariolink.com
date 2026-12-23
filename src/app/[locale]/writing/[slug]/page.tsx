import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { AgreementFigure, BlanketFigure, ThirtyFigure } from "@/components/Charts";
import SiteNav from "@/components/SiteNav";
import Title from "@/components/Title";
import { ART } from "@/scenes";
import { ARTICLES, type Part } from "@/data/articles";
import { CV } from "@/data/cv";
import { pageMeta } from "@/data/meta";
import { SITE, UI } from "@/data/site";
import { GROUPS, WRITING } from "@/data/writing";

type Props = { params: Promise<{ locale: string; slug: string }> };

/** Characters that only the articles use; the rest come from the site font. */
const text = localFont({
  variable: "--font-text",
  src: [
    { path: "../../../../fonts/text-500.woff2", weight: "400" },
    { path: "../../../../fonts/text-900.woff2", weight: "700" },
  ],
  adjustFontFallback: false,
});

/** The articles are Chinese only. /en/writing/:slug redirects here (next.config.ts). */
export const dynamicParams = false;
export function generateStaticParams() {
  return WRITING.map((a) => ({ locale: "zh", slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = WRITING.find((x) => x.slug === slug);
  if (!a) notFound();
  return pageMeta({ locale: "zh", path: `/writing/${slug}`, title: `${a.title}｜${CV.zh.name}`, description: a.summary, zhOnly: true, type: "article" });
}

const FIGURES = { blanket: BlanketFigure, agreement: AgreementFigure, thirty: ThirtyFigure };

/** Turns **phrase** into bold. */
const rich = (s: string): ReactNode => s.split("**").map((x, i) => (i % 2 ? <strong key={i}>{x}</strong> : x));

function render(part: Part, i: number): ReactNode {
  if (typeof part === "string") return <p key={i}>{rich(part)}</p>;
  if ("h" in part) return <h2 key={i} id={`s${i}`}>{part.h}</h2>;
  if ("list" in part) return <ul key={i}>{part.list.map((x) => <li key={x}>{rich(x)}</li>)}</ul>;
  if ("art" in part) {
    const Art = ART[part.art];
    return <figure key={i} className="art"><Art />{part.caption && <figcaption>{part.caption}</figcaption>}</figure>;
  }
  if ("table" in part) {
    const [head, ...rows] = part.table;
    return (
      <div className="scroll compare" key={i} tabIndex={0} role="region" aria-label={head.filter(Boolean).join("，")}>
        <table>
          <thead><tr>{head.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, j) => (j ? <td key={c} data-label={head[j]}>{c}</td> : <th key={c} scope="row">{c}</th>))}</tr>)}</tbody>
        </table>
      </div>
    );
  }
  const Figure = FIGURES[part.figure];
  return <Figure key={i} />;
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const index = WRITING.findIndex((x) => x.slug === slug);
  const meta = WRITING[index];
  const article = ARTICLES[slug];
  if (!meta || !article) notFound();
  const ui = UI.zh;
  const heads = article.body.flatMap((x, i) => (typeof x !== "string" && "h" in x ? [{ i, h: x.h }] : []));
  const [newer, older] = [WRITING[index - 1], WRITING[index + 1]];
  const [y, m, d] = meta.date.split("-").map(Number);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "BlogPosting", headline: meta.title, description: meta.summary, inLanguage: "zh-CN",
    datePublished: meta.date, url: `${SITE}/zh/writing/${slug}`, author: { "@type": "Person", name: CV.zh.name, url: `${SITE}/zh` },
    copyrightYear: y, copyrightHolder: { "@type": "Person", name: CV.zh.name }, copyrightNotice: `© ${CV.zh.name}`,
  };

  return (
    <div className={text.variable}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteNav locale="zh" current="writing" other="/en/writing" />
      <main className="article" id="content">
        <nav className="toc" aria-label="本文目录">
          {heads.length > 1 && <><p>本文</p><ol>{heads.map((x) => <li key={x.i}><a href={`#s${x.i}`}>{x.h}</a></li>)}</ol></>}
        </nav>
        <article className="wm">
          <header>
            <h1><Title text={meta.title} /></h1>
            <p className="take">{meta.summary}</p>
            <p className="meta"><time dateTime={meta.date}>{y} 年 {m} 月 {d} 日</time><span>{GROUPS[meta.group].zh}</span></p>
          </header>
          {article.body.map(render)}
          {article.refs && (
            <section className="references">
              <h2>{ui.refs}</h2>
              <ol>{article.refs.map((r, i) => <li key={r.text}><i>[{i + 1}]</i><span>{r.url ? <a href={r.url}>{r.text}</a> : r.text}</span></li>)}</ol>
            </section>
          )}
          <p className="origin">{article.origin}</p>
          <p className="rights">{ui.rights}<a href={`/zh/writing/${slug}`}>www.dariolink.com/zh/writing/{slug}</a></p>
        </article>
        <nav className="pager" aria-label={ui.back}>
          {newer ? <Link href={`/zh/writing/${newer.slug}`}><small>{ui.newer}</small>{newer.title}</Link> : <span />}
          <Link href="/zh/writing">{ui.back}</Link>
          {older ? <Link href={`/zh/writing/${older.slug}`}><small>{ui.older}</small>{older.title}</Link> : <span />}
        </nav>
      </main>
    </div>
  );
}
