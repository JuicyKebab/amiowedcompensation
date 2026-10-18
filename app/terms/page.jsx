import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Terms",
  description: "The terms for using this site.",
  alternates: { canonical: "/terms/" },
};

export default function Terms() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Terms of use</h1>
      <p className="mt-4 text-slate-700">
        By using {SITE.name} you accept these terms. If you do not agree, please do not use the site.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">What this is, and is not</h2>
      <p className="mt-3 text-slate-700">
        {SITE.name} is a free, independent tool that checks whether a flight may qualify for compensation under UK261 and EU261
        and shows you the free do-it-yourself route alongside the paid one. We are not a law firm and not a claim agency, and the
        result is information, not legal or financial advice. Claiming direct with the airline is always free. Whether a claim
        succeeds is decided by the airline and, ultimately, the relevant authority or court, not by us.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">Accuracy</h2>
      <p className="mt-3 text-slate-700">
        We apply the rules as we understand them to the details you enter and to public flight data, but we cannot guarantee the
        result is complete or error-free, and flight data can be wrong or incomplete. Treat the verdict as a starting point and
        confirm your own eligibility before relying on it. The site is provided &quot;as is&quot; and may change or be unavailable
        at any time.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">Links to claim agencies</h2>
      <p className="mt-3 text-slate-700">
        If you choose to use a claim agency through a link here, their own terms and fees apply, and we may earn a commission at no
        extra cost to you. It never changes our verdict. See the{" "}
        <Link href="/methodology" className="underline underline-offset-2 hover:text-slate-900">methodology</Link> for how we work it out.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">Acceptable use and liability</h2>
      <p className="mt-3 text-slate-700">
        Use the site for your own, lawful, personal use; do not scrape or republish it at scale or interfere with how it runs. To
        the extent the law allows, we are not liable for any loss arising from your use of the site or from a decision you make
        based on it. Nothing here limits liability that cannot be limited by law.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">Changes, law and contact</h2>
      <p className="mt-3 text-slate-700">
        We may update these terms; the current version always appears here. These terms are governed by Belgian law, without
        affecting any mandatory consumer rights you have where you live. Questions: see the contact on our{" "}
        <Link href="/about" className="underline underline-offset-2 hover:text-slate-900">About page</Link>.
      </p>
    </div>
  );
}
