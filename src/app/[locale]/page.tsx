import type { Locale } from "@/i18n/config";
import Home from "@/components/Home";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <Home locale={locale as Locale} />;
}
