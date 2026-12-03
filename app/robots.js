import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

// Alle crawlers incl. AI search/answer bots toegestaan (citatie = groeikanaal).
export default function robots() {
  return {
    rules: [
      // /api/ and /mcp are machine endpoints (400 without params, 405 on GET): Search Console
      // reports them as "Blocked due to other 4xx issue" when crawlable. MCP clients ignore robots.txt.
      { userAgent: "*", allow: "/", disallow: ["/api/", "/mcp$"] },
      // Expliciet toegestaan: AI-search/answer-bots (citatie = groeikanaal).
      { userAgent: ["GPTBot", "ChatGPT-User", "Google-Extended", "ClaudeBot", "anthropic-ai", "PerplexityBot", "Applebot-Extended", "Bytespider", "CCBot"], allow: "/", disallow: ["/api/", "/mcp$"] },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
