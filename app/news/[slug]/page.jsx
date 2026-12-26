import Link from "next/link";
import { notFound } from "next/navigation";
import Byline from "@/components/Byline";
import JsonLd from "@/components/JsonLd";
import { POSTS, findPost } from "@/lib/news";
import { SITE, AUTHOR, absoluteUrl } from "@/lib/site";
import { breadcrumbJsonLd } from "@/lib/schema";

export const dynamicParams = false;
export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const p = findPost((await params).slug);
  if (!p) return {};
  return { title: p.title, description: p.description, alternates: { canonical: `/news/${p.slug}/` } };
}

export default async function Post({ params }) {
  const p = findPost((await params).slug);
  if (!p) notFound();
  const url = absoluteUrl(`/news/${p.slug}/`);
  const trail = [{ name: "Home", path: "/" }, { name: "News", path: "/news/" }, { name: p.title, path: `/news/${p.slug}/` }];
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <nav className="text-sm text-slate-500" aria-label="Breadcrumb">
        <Link href="/" className="underline">Home</Link> / <Link href="/news/" className="underline">News</Link>
      </nav>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">{p.title}</h1>
      <Byline className="mt-3" updated={p.date} />
      <p className="mt-4 text-lg text-slate-700">{p.description}</p>
      <p.Body />
      <p className="mt-10 text-sm text-slate-500">
        General information, not legal advice. Figures from the UK Civil Aviation Authority unless stated; method on the{" "}
        <Link href="/methodology/#delay-statistics" className="underline">methodology page</Link>. More in{" "}
        <Link href="/news/" className="underline">news</Link>.
      </p>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          "@id": `${url}#article`,
          headline: p.title,
          description: p.description,
          datePublished: p.date,
          dateModified: p.date,
          ...(AUTHOR.name ? { author: { "@type": "Person", name: AUTHOR.name, url: absoluteUrl(AUTHOR.url) } } : {}),
          publisher: { "@id": `${SITE.url}/#org` },
          mainEntityOfPage: url,
        }}
      />
      <JsonLd data={breadcrumbJsonLd(trail)} />
    </article>
  );
}
