// Human-readable info page about the AmIOwed MCP server (the JSON-RPC endpoint
// itself lives at /mcp). Gives directories/AI users a page to link to and
// complements the machine layer (llms.txt).
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://amiowedcompensation.com";
const REPO = "https://github.com/JuicyKebab/amiowed-mcp";
const ACCENT = "var(--color-accent)";
export const revalidate = 86400;

const TOOLS = [
  ["check_compensation", "Check UK261/EU261 eligibility and amount for a route, delay or cancellation. Returns the jurisdiction, distance band and links to the calculator and free claim letter."],
  ["list_airports", "Supported airports: IATA code, city, name and region (UK / EU / OTHER)."],
];

export async function generateMetadata() {
  return {
    title: "AmIOwed MCP server — AI access to flight compensation checks",
    description: "Free MCP server (Streamable HTTP) to check UK261/EU261 flight delay and cancellation compensation. Tools: check_compensation, list_airports.",
    alternates: { canonical: `${SITE}/mcp-server` },
  };
}

export default function McpServerPage() {
  const jsonLd = {
    "@context": "https://schema.org", "@type": "SoftwareApplication",
    name: "AmIOwed MCP server", applicationCategory: "DeveloperApplication",
    operatingSystem: "Any (Model Context Protocol / Streamable HTTP)",
    url: `${SITE}/mcp-server`, offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" },
    description: "MCP server to check UK261/EU261 flight compensation eligibility and amount.",
    creator: { "@type": "Organization", name: "AmIOwed", url: SITE },
  };
  return (
    <div className="mcpp">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <style>{`
        .mcpp { max-width: 760px; margin: 0 auto; padding: 48px 20px 80px; font-family: var(--font-body); color: var(--color-ink); line-height: 1.6; }
        .mcpp h1 { font-size: clamp(2rem, 4vw, 2.8rem); font-weight: 800; letter-spacing: var(--tracking-display); line-height: 1.02; margin: 0 0 10px; }
        .mcpp-sub { font-size: 1.1rem; color: var(--color-muted); margin: 0 0 36px; }
        .mcpp h2 { font-size: 1.3rem; font-weight: 800; margin: 36px 0 12px; }
        .mcpp-kv { display: grid; grid-template-columns: minmax(6rem, 140px) minmax(0, 1fr); gap: 6px 14px; margin: 0 0 20px; font-size: 0.95rem; }
        .mcpp-kv dt { color: var(--color-muted); }
        .mcpp-kv dd { margin: 0; font-weight: 800; min-width: 0; overflow-wrap: anywhere; }
        .mcpp code, .mcpp pre { font-family: var(--font-body); }
        .mcpp pre { background: var(--color-ink); color: var(--color-accent-2); border: var(--rule-bar) solid var(--color-ink); border-radius: 0; padding: 14px 16px; overflow-x: auto; font-size: 0.88rem; }
        .mcpp-tools { list-style: none; padding: 0; margin: 0; }
        .mcpp-tool { padding: 12px 0; border-bottom: 1px solid var(--color-rule); }
        .mcpp-tool code { background: var(--color-paper-2); padding: 2px 7px; border-radius: 0; font-size: 0.85rem; font-weight: 800; color: ${ACCENT}; }
        .mcpp-tool span { display: block; color: var(--color-muted); font-size: 0.9rem; margin-top: 4px; }
        .mcpp-links { display: flex; flex-wrap: wrap; gap: 10px 20px; margin-top: 20px; }
        .mcpp-links a { color: ${ACCENT}; font-weight: 500; text-decoration: underline; display: inline-flex; align-items: center; min-height: 44px; }
        .mcpp-links a:hover { text-decoration: underline; }
      `}</style>

      <h1>AmIOwed MCP server</h1>
      <p className="mcpp-sub">Give AI assistants live access to UK261/EU261 flight compensation checks.</p>

      <h2>What is this?</h2>
      <p>A Model Context Protocol (MCP) server. AI assistants (like Claude and ChatGPT) can check flight delay and cancellation compensation eligibility and amounts directly. Free, no account, read-only.</p>

      <h2>Connect</h2>
      <dl className="mcpp-kv">
        <dt>Endpoint</dt><dd><code>{SITE}/mcp</code></dd>
        <dt>Transport</dt><dd>Streamable HTTP</dd>
        <dt>Auth</dt><dd>none (public, read-only)</dd>
      </dl>

      <h2>Install in Claude Code</h2>
      <pre>claude mcp add --transport http amiowed {SITE}/mcp</pre>

      <h2>Tools</h2>
      <ul className="mcpp-tools">
        {TOOLS.map(([name, desc]) => (
          <li key={name} className="mcpp-tool"><code>{name}</code><span>{desc}</span></li>
        ))}
      </ul>

      <h2>More</h2>
      <div className="mcpp-links">
        <a href={REPO}>Source &amp; listing (GitHub)</a>
        <a href={`${SITE}/llms.txt`}>Machine-readable (llms.txt)</a>
        <a href={SITE}>Back to AmIOwed</a>
      </div>
    </div>
  );
}
