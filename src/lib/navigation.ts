import type { Locale } from "../i18n/config";

/** Navigation and search share the current human-interface locale. */
export function localizedHref(href: string, locale: Locale): string {
  return `/${locale}${href === "/" ? "" : href}`;
}

export function switchLocalePath(pathname: string, locale: Locale, target: Locale): string {
  const prefix = `/${locale}`;
  const path = pathname === prefix
    ? ""
    : pathname.startsWith(`${prefix}/`)
      ? pathname.slice(prefix.length)
      : pathname;
  return `/${target}${path}`;
}
