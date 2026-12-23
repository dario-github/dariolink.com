import type { Locale } from "@/i18n/config";
import Cover from "@/components/Covers";
import Title from "@/components/Title";
import type { ArticleMeta } from "@/data/writing";

/** The articles are in Chinese, so both languages link to the same page. */
export default function ArticleList({ locale, articles }: { locale: Locale; articles: ArticleMeta[] }) {
  const zh = locale === "zh";
  return (
    <ol className="gallery">
      {articles.map((a) => (
        <li key={a.slug}>
          <a href={`/zh/writing/${a.slug}`} hrefLang="zh-CN">
            <Cover slug={a.slug} />
            <b>{zh ? <Title text={a.title} /> : a.titleEn}</b>
          </a>
          <p>{zh ? a.summary : a.summaryEn}</p>
          <time className="date" dateTime={a.date}>{a.date.slice(0, 7).replace("-", ".")}</time>
        </li>
      ))}
    </ol>
  );
}
