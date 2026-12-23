import type { Locale } from "@/i18n/config";
import type { ArticleMeta } from "@/data/writing";

/** The articles are in Chinese, so both languages link to the same page. */
export default function ArticleList({ locale, articles }: { locale: Locale; articles: ArticleMeta[] }) {
  const zh = locale === "zh";
  return (
    <ol className="list articles">
      {articles.map((a) => (
        <li key={a.slug}>
          <time className="date" dateTime={a.date}>{a.date.slice(0, 7).replace("-", ".")}</time>
          <b><a href={`/zh/writing/${a.slug}`} hrefLang="zh-CN">{zh ? a.title : a.titleEn}</a></b>
          <p>{zh ? a.summary : a.summaryEn}</p>
        </li>
      ))}
    </ol>
  );
}
