import { absoluteUrl } from "@/lib/site";
import { allAirlinePages } from "@/data/airlines";
import { allReasonSlugs } from "@/lib/reasons";
import { VERIFIED } from "@/lib/rules";
import { allAirports } from "@/lib/airportDelays";
import { POSTS } from "@/lib/news";
import { MARKETS, pathFor } from "@/lib/i18n";

export const dynamic = "force-static";

export default function sitemap() {
  const lastModified = new Date(VERIFIED);
  const statics = ["/", "/flight-delay-compensation/", "/flight-compensation-airline-rejected/", "/flight-status/", "/embed/", "/claim-letter/", "/uk261/", "/eu261/", "/uk261-vs-eu261/", "/changelog/", "/about/", "/methodology/", "/uk-flight-delay-statistics-2025/", "/uk-airport-delays/", "/uk-flight-delays-by-route/", "/tui-holiday-compensation/", "/jet2-holiday-compensation/", "/privacy/", "/terms/", "/alternatives/", "/news/"];
  return [
    ...statics.map((p) => ({ url: absoluteUrl(p), lastModified, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.5 })),
    ...allAirlinePages()
      .map((p) => ({ url: absoluteUrl(`/${p.slug}/`), lastModified, changeFrequency: "monthly", priority: 0.8 })),
    // Per-airport delay pages (UK CAA data).
    ...allAirports().map((a) => ({ url: absoluteUrl(`/uk-airport-delays/${a.slug}/`), lastModified, changeFrequency: "yearly", priority: 0.7 })),
    ...POSTS.map((p) => ({ url: absoluteUrl(`/news/${p.slug}/`), lastModified: new Date(p.date), changeFrequency: "yearly", priority: 0.6 })),
    // EU markets in their own language (pillar, extraordinary circumstances, claim letter).
    ...MARKETS.flatMap((m) => ["pillar", "extraordinary", "letter"].map((k) => ({ url: absoluteUrl(pathFor(m, k)), lastModified, changeFrequency: "monthly", priority: 0.7 }))),
    // Per-cause ("extraordinary circumstances") pages under the hub.
    ...allReasonSlugs().map((slug) => ({ url: absoluteUrl(`/flight-delay-compensation/${slug}/`), lastModified, changeFrequency: "monthly", priority: 0.7 })),
  ];
}
