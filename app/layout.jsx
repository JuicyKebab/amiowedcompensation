import "./globals.css";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import { organizationJsonLd } from "@/lib/schema";

const DESCRIPTION =
  "Independent UK261 and EU261 flight compensation checker. See if a delayed or cancelled flight owes you up to 520 pounds, then claim it free yourself or via an agency.";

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
    <html lang="en-GB">
      <body className="flex min-h-dvh flex-col bg-slate-50 text-slate-900 antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-brand focus:shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">Skip to main content</a>
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 px-4 py-1">
            <Link href="/" className="inline-flex min-h-11 items-center text-lg font-bold tracking-tight text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">{SITE.name}</Link>
            <nav aria-label="Primary" className="flex flex-wrap items-center gap-x-1 text-sm font-medium text-slate-600">
              <Link href="/#check" className="inline-flex min-h-11 items-center px-2 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">Check</Link>
              <Link href="/flight-delay-compensation" className="inline-flex min-h-11 items-center px-2 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">By airline</Link>
              <Link href="/uk261" className="inline-flex min-h-11 items-center px-2 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">UK261</Link>
              <Link href="/eu261" className="inline-flex min-h-11 items-center px-2 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">EU261</Link>
              <Link href="/flight-status" className="inline-flex min-h-11 items-center px-2 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">Flight status</Link>
            </nav>
          </div>
        </header>
        <main id="main" className="flex-1">{children}</main>
        <footer className="mt-16 border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-8 text-sm text-slate-600">
            <div className="flex flex-wrap gap-x-2">
              <Link href="/flight-delay-compensation" className="inline-flex min-h-11 items-center px-2 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">Compensation by airline</Link>
              <Link href="/claim-letter" className="inline-flex min-h-11 items-center px-2 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">Free claim letter</Link>
              <Link href="/flight-compensation-airline-rejected" className="inline-flex min-h-11 items-center px-2 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">Airline said no?</Link>
              <Link href="/about" className="inline-flex min-h-11 items-center px-2 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">About & affiliate disclosure</Link>
              <Link href="/methodology" className="inline-flex min-h-11 items-center px-2 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">Methodology</Link>
              <Link href="/uk-flight-delay-statistics-2025" className="inline-flex min-h-11 items-center px-2 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">Delay statistics 2025</Link>
              <Link href="/alternatives" className="inline-flex min-h-11 items-center px-2 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">Alternatives</Link>
              <Link href="/changelog" className="inline-flex min-h-11 items-center px-2 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">Changelog</Link>
              <Link href="/privacy" className="inline-flex min-h-11 items-center px-2 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">Privacy</Link>
              <Link href="/terms" className="inline-flex min-h-11 items-center px-2 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">Terms</Link>
              <a href="https://www.instagram.com/amiowedcomp/" target="_blank" rel="me noopener" className="inline-flex min-h-11 items-center px-2 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">Instagram</a>
              <a href="https://www.facebook.com/profile.php?id=61595377379267" target="_blank" rel="me noopener" className="inline-flex min-h-11 items-center px-2 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">Facebook</a>
              <a href="https://github.com/JuicyKebab/amiowed-mcp" target="_blank" rel="noopener" className="inline-flex min-h-11 items-center px-2 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">GitHub</a>
              <Link href="/mcp-server" className="inline-flex min-h-11 items-center px-2 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">MCP server</Link>
            </div>
            <p className="mt-4 max-w-2xl">
              {SITE.name} gives general information on air passenger rights, not legal advice. Compensation is never
              guaranteed. Always check the airline's stated reason before claiming.
            </p>
          </div>
        </footer>
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
