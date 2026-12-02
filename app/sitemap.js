import { absoluteUrl } from "@/lib/site";
import { allAirlinePages } from "@/data/airlines";
import { allReasonSlugs } from "@/lib/reasons";
import { VERIFIED } from "@/lib/rules";

export const dynamic = "force-static";

export default function sitemap() {
  const lastModified = new Date(VERIFIED);
  const statics = ["/", "/flight-delay-compensation/", "/flight-compensation-airline-rejected/", "/flight-status/", "/claim-letter/", "/uk261/", "/eu261/", "/uk261-vs-eu261/", "/changelog/", "/about/", "/methodology/", "/uk-flight-delay-statistics-2025/","/privacy/", "/terms/", "/alternatives/"];
  return [
    ...statics.map((p) => ({ url: absoluteUrl(p), lastModified, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.5 })),
    // jet2-flight-cancellation-compensation redirect naar de delay-variant
    // (worker.js, GSC-cannibalisatie 27 okt) -- niet in de sitemap als redirect-URL.
    ...allAirlinePages()
      .filter((p) => p.slug !== "jet2-flight-cancellation-compensation")
      .map((p) => ({ url: absoluteUrl(`/${p.slug}/`), lastModified, changeFrequency: "monthly", priority: 0.8 })),
    // Per-cause ("extraordinary circumstances") pages under the hub.
    ...allReasonSlugs().map((slug) => ({ url: absoluteUrl(`/flight-delay-compensation/${slug}/`), lastModified, changeFrequency: "monthly", priority: 0.7 })),
  ];
}
