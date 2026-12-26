import Link from "next/link";
import { POSTS } from "@/lib/news";

export const metadata = {
  title: "Flight delay news and data",
  description: "Short, sourced updates on UK flight delays, cancellations, strikes and passenger rights, with what they mean for compensation.",
  alternates: { canonical: "/news/", types: { "application/rss+xml": "/news/rss.xml" } },
};

export default function News() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Flight delay news and data</h1>
      <p className="mt-4 text-lg text-slate-700">
        Short updates when something changes for UK passengers: new delay figures, strikes and big disruptions, and rule
        changes, with what each one means for a compensation claim. Every figure is sourced. <a href="/news/rss.xml" className="text-sky-700 underline">RSS feed</a>.
      </p>
      <ul className="mt-8 divide-y divide-slate-200">
        {POSTS.map((p) => (
          <li key={p.slug} className="py-5">
            <time dateTime={p.date} className="text-sm text-slate-500">{p.date}</time>
            <h2 className="mt-1 text-xl font-semibold text-slate-900">
              <Link href={`/news/${p.slug}/`} className="hover:text-sky-700">{p.title}</Link>
            </h2>
            <p className="mt-1 text-slate-700">{p.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
