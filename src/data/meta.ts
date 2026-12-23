import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { SITE } from "@/data/site";

/** Every page sets its own canonical address; a child page replaces the parent's as a whole. */
export function pageMeta({ locale, path, title, description, zhOnly, type = "website" }: {
  locale: Locale; path: string; title: string; description: string; zhOnly?: boolean; type?: "website" | "article" | "profile";
}): Metadata {
  const url = `${SITE}/${locale}${path}`;
  const image = { url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: zhOnly ? undefined : { "zh-CN": `/zh${path}`, en: `/en${path}` },
      types: { "text/markdown": "/resume.md", "application/rss+xml": "/feed.xml" },
    },
    openGraph: { title, description, type, url, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
