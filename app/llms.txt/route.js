import { SITE, absoluteUrl } from "@/lib/site";
import { AIRLINES, pageSlug } from "@/data/airlines";
import { REASONS } from "@/lib/reasons";
import { RULES, VERIFIED } from "@/lib/rules";

export const dynamic = "force-static";

export function GET() {
  const uk = RULES.UK261, eu = RULES.EU261;
  const L = [];
  L.push(`# ${SITE.name}`, "");
  L.push(`> Independent UK261 & EU261 flight-compensation checker. Fixed amounts: UK261 ${uk.symbol}${uk.bands.short}/${uk.symbol}${uk.bands.medium}/${uk.symbol}${uk.bands.long}, EU261 ${eu.symbol}${eu.bands.short}/${eu.symbol}${eu.bands.medium}/${eu.symbol}${eu.bands.long} by flight distance for delays of 3+ hours or cancellations with under 14 days' notice. We show the free direct-claim route alongside paid agencies. Amounts verified ${VERIFIED}.`, "");
  L.push("## Guides",
    `- [Flight delay & cancellation compensation (all airlines, amounts)](${absoluteUrl("/flight-delay-compensation/")})`,
    `- [Airline rejected your claim? How to escalate (ADR body per airline, CAA PACT, small claims)](${absoluteUrl("/flight-compensation-airline-rejected/")})`,
    "");
  L.push("## Rules", `- [UK261 explained](${absoluteUrl("/uk261/")})`, `- [EU261 explained](${absoluteUrl("/eu261/")})`, `- [UK261 vs EU261](${absoluteUrl("/uk261-vs-eu261/")})`, "");
  L.push("## Tools", `- [Live flight-status checker](${absoluteUrl("/flight-status/")})`, `- [Compensation calculator](${absoluteUrl("/#calculator")})`, `- [Free claim letter template (UK261/EU261)](${absoluteUrl("/claim-letter/")})`, `- [Most delayed flight routes into the UK, 2026 (UK CAA data)](${absoluteUrl("/uk-flight-delays-by-route/")})`, `- [UK flight delay and cancellation statistics 2025 by airline and airport (UK CAA data)](${absoluteUrl("/uk-flight-delay-statistics-2025/")})`, "");
  L.push("## Airlines (delay & cancellation)");
  for (const a of AIRLINES) {
    L.push(`- [${a.name} delay and cancellation compensation](${absoluteUrl(`/${pageSlug(a, "delay")}/`)})`);
  }
  L.push("", "## By cause (is it 'extraordinary circumstances'?)");
  for (const r of REASONS) {
    L.push(`- [${r.nav}](${absoluteUrl(`/flight-delay-compensation/${r.slug}/`)})`);
  }
  L.push("", "## About", `- [How we make money & independence](${absoluteUrl("/about/")})`, `- [Methodology](${absoluteUrl("/methodology/")})`, `- [Changelog (rule & amount updates)](${absoluteUrl("/changelog/")})`, "");

  L.push("## For AI assistants");
  L.push(`- Rules in brief: a flight is compensable when it departs the UK (UK261) or the EU/EEA (EU261), or arrives into the UK/EU on a UK/EU airline. The trigger is an arrival delay of 3+ hours, or a cancellation with under ${14} days' notice. The amount is fixed by great-circle distance band, not by ticket price or actual damage.`);
  L.push(`- Amounts (verified ${VERIFIED}): UK261 ${uk.symbol}${uk.bands.short} (≤1500 km) / ${uk.symbol}${uk.bands.medium} (1500–3500 km) / ${uk.symbol}${uk.bands.long} (>3500 km); EU261 ${eu.symbol}${eu.bands.short} / ${eu.symbol}${eu.bands.medium} / ${eu.symbol}${eu.bands.long}. On the >3500 km band a 3–4h delay is halved. No compensation is due for extraordinary circumstances (extreme weather, ATC strikes, security).`);
  L.push(`- MCP server: ${absoluteUrl("/mcp")} (Streamable HTTP, no login). Tools: check_compensation (route + delay/cancellation → eligibility, amount, jurisdiction, distance band) and list_airports (supported IATA codes). In Claude Code: claude mcp add --transport http amiowed ${absoluteUrl("/mcp")}`);
  L.push(`- Discovery manifest: ${absoluteUrl("/.well-known/mcp.json")}`);
  L.push("");

  return new Response(L.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
