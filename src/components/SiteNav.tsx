import type { Locale } from "@/i18n/config";
import { CV } from "@/data/cv";
import { PATHS, UI, type Section } from "@/data/site";

/** `other` is the same page in the other language, or the closest one. */
export default function SiteNav({ locale, current, other }: { locale: Locale; current: Section; other?: string }) {
  const ui = UI[locale];
  const next = locale === "zh" ? "en" : "zh";
  const lang = next === "zh" ? "zh-CN" : "en";
  return (
    <nav className="site" aria-label={ui.menu}>
      <a className="who" href={`/${locale}`}>{CV[locale].name}</a>
      {(Object.keys(PATHS) as Section[]).map((s) => (
        <a key={s} href={`/${locale}${PATHS[s]}`} aria-current={s === current ? "page" : undefined}>{ui.nav[s]}</a>
      ))}
      <a className="lang" href={other ?? `/${next}${PATHS[current]}`} hrefLang={lang} lang={lang}>{ui.other}</a>
    </nav>
  );
}
