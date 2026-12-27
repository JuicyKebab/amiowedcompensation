import { SITE } from "@/lib/site";

export const metadata = { title: "Privacy", description: "How we handle data.", alternates: { canonical: "/privacy/" } };

export default function Privacy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Privacy</h1>
      <p className="mt-4 text-slate-700">
        {SITE.name} needs no account and asks for no personal details to give you a verdict. A flight-status check sends
        only the flight number and date to our server to fetch public flight data; we don&rsquo;t store it against you.
        If you follow a link to a claim agency, their own privacy terms apply.
      </p>
      <p className="mt-3 text-slate-700">
        If you click &ldquo;Accept&rdquo; in the cookie banner, we use Google Analytics 4 to count visits and see which pages
        are read. Google then receives your IP address, browser type, the pages you view and a random identifier stored in
        a _ga cookie. Ad features are off. If you click &ldquo;Decline&rdquo;, Google Analytics never loads. You can change
        your choice at any time with the &ldquo;Cookies&rdquo; button at the bottom left. The legal basis is your consent.
        We don&rsquo;t sell data.
        Questions: see the contact on our About page.
      </p>
    </div>
  );
}
