import type { Metadata } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { locales, type Locale } from "@/i18n/config";
import { CV, EMAIL, GITHUB, LINKEDIN } from "@/data/cv";
import "../globals.css";

const latin = localFont({
  variable: "--font-latin",
  src: [
    { path: "../../fonts/stix-400.woff2", weight: "400" },
    { path: "../../fonts/stix-700.woff2", weight: "700" },
  ],
  adjustFontFallback: false,
});

const song = localFont({
  variable: "--font-song",
  src: [
    { path: "../../fonts/song-500.woff2", weight: "400" },
    { path: "../../fonts/song-900.woff2", weight: "700" },
  ],
  adjustFontFallback: false,
});

interface Props {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const cv = CV[locale as Locale];
  const title = locale === "zh" ? `${cv.name}｜${cv.title}` : `${cv.name}, ${cv.title}`;
  const url = `https://www.dariolink.com/${locale}`;
  return {
    metadataBase: new URL("https://www.dariolink.com"),
    title,
    description: cv.description,
    robots: { index: true, follow: true },
    alternates: { canonical: url, languages: { "zh-CN": "/zh", en: "/en" }, types: { "text/markdown": "/resume.md" } },
    openGraph: { title, description: cv.description, type: "profile", url },
    twitter: { card: "summary_large_image", title, description: cv.description },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const cv = CV[locale as Locale];
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "章东丞",
    alternateName: ["Dongcheng Zhang", "Dario Zhang"],
    jobTitle: cv.title,
    worksFor: { "@type": "Organization", name: "中文在线", alternateName: "COL" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Tongji University", alternateName: "同济大学" },
    description: cv.description,
    email: `mailto:${EMAIL}`,
    url: `https://www.dariolink.com/${locale}`,
    sameAs: [GITHUB, LINKEDIN],
  };

  return (
    <html lang={locale === "zh" ? "zh-CN" : "en"} className={`${latin.variable} ${song.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
