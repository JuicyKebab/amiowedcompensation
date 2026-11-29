import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

// Alle crawlers incl. AI search/answer bots toegestaan (citatie = groeikanaal).
export default function robots() {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      // Expliciet toegestaan: AI-search/answer-bots (citatie = groeikanaal).
      { userAgent: ["GPTBot", "ChatGPT-User", "Google-Extended", "ClaudeBot", "anthropic-ai", "PerplexityBot", "Applebot-Extended", "Bytespider", "CCBot"], allow: "/" },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
