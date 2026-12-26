import { notFound } from "next/navigation";
import MarketPage, { marketMetadata } from "@/components/MarketPage";
import { market } from "@/lib/i18n";

const m = market("nl");
const kindOf = (slug) => Object.keys(m.slugs).find((k) => m.slugs[k] === slug);
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.values(m.slugs).map((page) => ({ page }));
}
export async function generateMetadata({ params }) {
  const k = kindOf((await params).page);
  return k ? marketMetadata(m, k) : {};
}
export default async function Page({ params }) {
  const k = kindOf((await params).page);
  if (!k) notFound();
  return <MarketPage m={m} kind={k} />;
}
