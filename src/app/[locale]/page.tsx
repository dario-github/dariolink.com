import type { Locale } from "@/i18n/config";
import Paper from "@/components/Paper";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <Paper locale={locale as Locale} />;
}
