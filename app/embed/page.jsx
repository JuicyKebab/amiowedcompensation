import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import CopyEmbed from "@/components/CopyEmbed";
import { SITE, absoluteUrl } from "@/lib/site";
import { breadcrumbJsonLd } from "@/lib/schema";

export const metadata = {
  title: "Free flight delay widgets for your website",
  description:
    "Two free widgets for your site: an EU261 flight delay compensation calculator and UK airport delay statistics from the CAA. No signup, one line of code each. Copy the embed code.",
  alternates: { canonical: "/embed/" },
};

const widgetUrl = absoluteUrl("/embed/eu261");

const SNIPPET = `<iframe src="${widgetUrl}" title="EU261 compensation calculator" width="100%" height="560" style="border:2px solid #0a0d13;max-width:440px" loading="lazy"></iframe>
<script>addEventListener("message",function(e){var f=document.querySelector('iframe[src*="${SITE.url.replace(/^https?:\/\//, "")}/embed/eu261"]');if(f&&e.source===f.contentWindow&&e.data&&e.data.amiowedWidget==="eu261"){var h=Number(e.data.height);if(h>0)f.style.height=Math.min(1200,Math.max(300,h))+"px"}});</script>`;

const delaysUrl = absoluteUrl("/embed/uk-airport-delays");

const SNIPPET_DELAYS = `<iframe src="${delaysUrl}" title="UK airport delay statistics" width="100%" height="420" style="border:2px solid #0a0d13;max-width:440px" loading="lazy"></iframe>
<script>addEventListener("message",function(e){var f=document.querySelector('iframe[src*="${SITE.url.replace(/^https?:\/\//, "")}/embed/uk-airport-delays"]');if(f&&e.source===f.contentWindow&&e.data&&e.data.amiowedWidget==="uk-airport-delays"){var h=Number(e.data.height);if(h>0)f.style.height=Math.min(1200,Math.max(300,h))+"px"}});</script>`;

export default function EmbedPage() {
  const trail = [{ name: "Home", path: "/" }, { name: "Embed our widgets", path: "/embed/" }];
  const app = (name, id, description) => ({
    "@type": "WebApplication",
    name: `${SITE.name} ${name}`,
    url: absoluteUrl(`/embed/#${id}`),
    applicationCategory: "TravelApplication",
    operatingSystem: "Web",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
    description,
  });
  const appJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      app("EU261 compensation calculator", "eu261", "Calculates the EU261 flight delay compensation amount from the route and delay."),
      app("UK airport delay statistics", "uk-airport-delays", "Average delay, cancellations and long delays for 17 UK airports, from the UK CAA 2025 punctuality data."),
    ],
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <JsonLd data={appJsonLd} />

      <nav className="text-sm text-slate-500">
        <Link href="/" className="hover:underline">Home</Link> <span aria-hidden>/</span> Embed the calculator
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Free flight delay widgets for your website
      </h1>
      <p className="mt-4 text-lg text-slate-600">
        If you write about delayed or cancelled flights, or about a UK airport, you can put these on your page. Readers
        check what EU261 owes them, or how often an airport is late, without leaving your site. Both are free, there&rsquo;s
        no signup, and one line of code adds each.
      </p>

      <h2 id="eu261" className="mt-10 text-2xl font-semibold text-slate-900">EU261 compensation calculator</h2>
      <section className="mt-4 grid gap-8 sm:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Live preview</h2>
          <p className="mt-1 text-sm text-slate-500">Exactly what your readers will see.</p>
          <div className="mt-4">
            <iframe
              // Preview loads the file itself: production 307s it to /embed/eu261 (the URL partners use,
              // unchanged); the Next dev server only serves the .html path.
              src="/embed/eu261.html"
              title="EU261 compensation calculator"
              width="100%"
              height="560"
              loading="lazy"
              style={{ border: "2px solid var(--color-ink)", maxWidth: 440 }}
            />
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-slate-900">Get the embed code</h2>
          <p className="mt-1 text-sm text-slate-500">Paste it into your page or CMS.</p>
          <div className="mt-4">
            <CopyEmbed snippet={SNIPPET} />
          </div>
          <p className="mt-3 text-xs text-slate-500">
            The small script auto-resizes the frame so there is never a scrollbar. Change
            {" "}<code className="rounded bg-slate-100 px-1">max-width</code> to fit your layout.
          </p>
        </div>
      </section>

      <section className="mt-14 grid gap-8 sm:grid-cols-2">
        <div>
          <h2 id="uk-airport-delays" className="text-xl font-semibold text-slate-900">UK airport delay statistics</h2>
          <p className="mt-1 text-sm text-slate-500">
            For airport guides and travel posts: readers pick a UK airport and see its average delay, cancellations and
            long delays, from the UK CAA punctuality data.
          </p>
          <div className="mt-4">
            <iframe
              src="/embed/uk-airport-delays.html"
              title="UK airport delay statistics"
              width="100%"
              height="420"
              loading="lazy"
              style={{ border: "2px solid var(--color-ink)", maxWidth: 440 }}
            />
          </div>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Embed code</h2>
          <p className="mt-1 text-sm text-slate-500">Same one-line paste. Figures are the 2025 CAA statistics.</p>
          <div className="mt-4">
            <CopyEmbed snippet={SNIPPET_DELAYS} />
          </div>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-xl font-semibold text-slate-900">Why add it</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            ["Useful to readers", "They get a number for their own flight without going anywhere else to find it."],
            ["Free", "No cost, no account, and it doesn't collect anything from the people who use it."],
            ["Stays right", "It follows Regulation 261/2004. If the amounts change, every copy updates at once, so you don't have to."],
            ["Light", "It's one iframe. No tracking, nothing heavy added to your page."],
          ].map(([h, p]) => (
            <li key={h} className="rounded-lg border border-slate-200 bg-white p-4">
              <span className="font-medium text-slate-900">{h}</span>
              <p className="mt-1 text-sm text-slate-600">{p}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 rounded-lg border border-slate-200 bg-slate-50 p-5">
        <h2 className="text-lg font-semibold text-slate-900">A note on accuracy</h2>
        <p className="mt-2 text-sm text-slate-600">
          It&rsquo;s an estimate from the EU261 distance bands and delay thresholds, not legal advice. It shows the
          standard amounts and says when compensation is not due, for example weather or strikes outside the
          airline&rsquo;s control. It links back to {SITE.name}, where readers can check their own flight.
        </p>
        <p className="mt-3 text-sm text-slate-600">
          Prefer to point readers at the full checker instead? Link to{" "}
          <Link href="/" className="text-sky-700 hover:underline">{SITE.url.replace(/^https?:\/\//, "")}</Link>.
        </p>
      </section>
    </div>
  );
}
