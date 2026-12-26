import MarketPage, { marketMetadata } from "@/components/MarketPage";
import { market } from "@/lib/i18n";

const m = market("de");
export const metadata = marketMetadata(m, "pillar");
export default function Page() {
  return <MarketPage m={m} kind="pillar" />;
}
