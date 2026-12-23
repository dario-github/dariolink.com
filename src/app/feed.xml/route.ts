import { CV } from "@/data/cv";
import { SITE, UI } from "@/data/site";
import { WRITING } from "@/data/writing";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const rfc822 = (date: string) => new Date(`${date}T08:00:00+08:00`).toUTCString();

export function GET() {
  const items = [...WRITING].sort((a, b) => b.date.localeCompare(a.date)).map((a) => {
    const link = `${SITE}/zh/writing/${a.slug}`;
    return `<item><title>${esc(a.title)}</title><link>${link}</link><guid isPermaLink="true">${link}</guid><pubDate>${rfc822(a.date)}</pubDate><description>${esc(a.summary)}</description></item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>${esc(CV.zh.name)}的${UI.zh.writing}</title><link>${SITE}/zh/writing</link><language>zh-cn</language>
<description>${esc(UI.zh.writingDescription)}</description>
<atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml"/>
${items.join("\n")}
</channel></rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
