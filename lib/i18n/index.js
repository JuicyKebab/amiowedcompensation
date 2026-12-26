// EU markets in their own language. Each lib/i18n/<lang>.js exports one MARKET object (schema in
// lib/i18n/SCHEMA.md). Pages live under /<lang>/ (pillar) and /<lang>/<slug>/ (extraordinary, letter).
import de from "./de.js";
import fr from "./fr.js";
import es from "./es.js";
import it from "./it.js";
import nl from "./nl.js";

export const MARKETS = [de, fr, es, it, nl];
export const market = (lang) => MARKETS.find((m) => m.lang === lang) ?? null;

// English equivalents for hreflang.
const EN = { pillar: "/eu261/", extraordinary: "/flight-delay-compensation/extraordinary-circumstances/", letter: "/claim-letter/" };

export function pathFor(m, kind) {
  return kind === "pillar" ? `/${m.lang}/` : `/${m.lang}/${m.slugs[kind]}/`;
}

// alternates.languages map for one page kind, shared by the English page and every market page.
export function hreflang(kind) {
  const map = { "en-GB": EN[kind], "x-default": EN[kind] };
  for (const m of MARKETS) map[m.hreflang] = pathFor(m, kind);
  return map;
}
