import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import Paper from "@/components/Paper";
import { CV } from "@/data/cv";
import { pageMeta } from "@/data/meta";
import { UI } from "@/data/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const cv = CV[locale];
  return pageMeta({ locale, path: "/cv", title: `${UI[locale].nav.cv}｜${cv.name}`, description: cv.description, type: "profile" });
}

export default async function Page({ params }: Props) {
  return <Paper locale={(await params).locale as Locale} />;
}
