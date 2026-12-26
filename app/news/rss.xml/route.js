import { SITE, absoluteUrl } from "@/lib/site";
import { POSTS } from "@/lib/news";

export const dynamic = "force-static";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const items = POSTS.map((p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${absoluteUrl(`/news/${p.slug}/`)}</link>
      <guid>${absoluteUrl(`/news/${p.slug}/`)}</guid>
      <pubDate>${new Date(`${p.date}T09:00:00Z`).toUTCString()}</pubDate>
      <description>${esc(p.description)}</description>
    </item>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${esc(SITE.name)} news</title>
    <link>${absoluteUrl("/news/")}</link>
    <description>UK flight delay news and data, and what it means for compensation.</description>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
