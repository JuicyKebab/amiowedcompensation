import "vanilla-cookieconsent/dist/cookieconsent.css";
import "./globals.css";
import "./_wayfind/site.css";
import Link from "next/link";
import { Chivo_Mono } from "next/font/google";
import Nav from "./_wayfind/Nav";
import JsonLd from "@/components/JsonLd";
import CookieConsent from "@/components/CookieConsent";
import { SITE } from "@/lib/site";
import { organizationJsonLd } from "@/lib/schema";

const DESCRIPTION =
  "Independent UK261 and EU261 flight compensation checker. See if a delayed or cancelled flight owes you up to 520 pounds, then claim it free yourself or via an agency.";

// Wayfind-thema (Hallmark): Chivo Mono (SIL OFL 1.1) zelf gehost via next/font, geen verzoeken naar Google.
const chivo = Chivo_Mono({ subsets: ["latin"], weight: ["400", "500", "800"], display: "swap", variable: "--font-chivo" });

const NAV = [
  ["/#check", "Check"],
  ["/flight-delay-compensation", "By airline"],
  ["/uk-airport-delays", "Airport delays"],
  ["/uk261", "UK261"],
  ["/flight-status", "Flight status"],
];

// Elke link van de oude footer, gegroepeerd. Externe links houden hun rel-waarde.
const FOOT = [
  ["Claim", [
    ["/flight-delay-compensation", "Compensation by airline"],
    ["/claim-letter", "Free claim letter"],
    ["/flight-compensation-airline-rejected", "Airline said no?"],
    ["/uk-flight-delay-statistics-2025", "Delay statistics 2025"],
    ["/uk-airport-delays", "UK airport delays"],
    ["/tui-holiday-compensation", "TUI holiday claims"],
    ["/jet2-holiday-compensation", "Jet2 holiday claims"],
    ["/eu261", "EU261"],
  ]],
  ["About", [
    ["/about", "About & affiliate disclosure"],
    ["/methodology", "Methodology"],
    ["/alternatives", "Alternatives"],
    ["/embed", "Free widgets for your site"],
    ["/news", "News"],
    ["/changelog", "Changelog"],
    ["/privacy", "Privacy"],
    ["/terms", "Terms"],
  ]],
  ["Elsewhere", [
    ["https://www.instagram.com/amiowedcomp/", "Instagram", "me noopener"],
    ["https://www.facebook.com/profile.php?id=61595377379267", "Facebook", "me noopener"],
    ["https://github.com/JuicyKebab/amiowed-mcp", "GitHub", "noopener"],
    ["/mcp-server", "MCP server"],
  ]],
];

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name}: ${SITE.tagline}`, template: `%s | ${SITE.name}` },
  description: DESCRIPTION,
  // Only non-page-specific OG fields here. Leaving out title/description/url lets Next
  // derive og:title, og:description and og:url per page from each page's title/description/
  // canonical, instead of every subpage inheriting the homepage card (SEO/share fix).
  openGraph: { type: "website", siteName: SITE.name },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB" className={`${chivo.variable} overflow-x-clip`}>
      <body className="flex min-h-dvh flex-col overflow-x-clip bg-slate-50 text-slate-900 antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-brand focus:shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">Skip to main content</a>
        <Nav name={SITE.name} items={NAV} />
        <main id="main" className="flex-1">{children}</main>
        <footer className="wf-foot">
          <div className="wf-wrap">
            <div className="wf-foot-cols">
              <p className="wf-foot-mark">{SITE.name}</p>
              {FOOT.map(([head, links]) => (
                <div key={head}>
                  <p className="wf-foot-head">{head}</p>
                  <ul>
                    {links.map(([href, label, rel]) => (
                      <li key={href}>
                        {rel ? <a href={href} target="_blank" rel={rel}>{label}</a> : <Link href={href}>{label}</Link>}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="wf-foot-legal">
              {SITE.name} gives general information on air passenger rights, not legal advice. Compensation is never
              guaranteed. Always check the airline’s stated reason before claiming.
            </p>
          </div>
        </footer>
        <JsonLd data={organizationJsonLd()} />
        <CookieConsent />
      </body>
    </html>
  );
}
