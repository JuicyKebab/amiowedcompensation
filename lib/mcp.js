// MCP-server (Streamable HTTP, stateless JSON-RPC 2.0 over POST). Hand-gerold, geen MCP-sdk.
// Draait in de Cloudflare Worker (worker.js), NIET als Next route handler: deze site is een
// statische export (output:"export"), die kan geen dynamische POST-route hosten -- net als
// /api/flight-status zit dit dus in de Worker. COMPUTE-tool, geen corpus: hergebruikt exact
// dezelfde assess()/haversineKm()/AIRPORTS als de live calculator (components/Calculator.jsx),
// zodat MCP en website gegarandeerd identieke bedragen geven.
import { assess } from "./engine.js";
import { haversineKm } from "./distance.js";
import { VERIFIED } from "./rules.js";
import { AIRPORTS, AIRPORT_LIST } from "../data/airports.js";

const PROTO = "2025-06-18";

function cors() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Mcp-Session-Id, Mcp-Protocol-Version",
  };
}

const TOOLS = [
  {
    name: "check_compensation",
    description:
      "Check UK261/EU261 flight compensation for a specific route. Resolves IATA codes, computes the great-circle distance band and returns: eligible yes/no, the amount (EUR for EU261, GBP for UK261), which jurisdiction applies, the distance band, and links to the calculator and the free claim letter. The verdict is a probability: no compensation is due for extraordinary circumstances (extreme weather, ATC strikes, security) and that cannot be derived from route data.",
    inputSchema: {
      type: "object",
      properties: {
        from: { type: "string", description: "Departure airport IATA code, e.g. LHR (see list_airports)" },
        to: { type: "string", description: "Arrival airport IATA code, e.g. JFK (see list_airports)" },
        delayHours: { type: "number", description: "Arrival delay in hours. Use for a delayed flight (3+ hours may qualify)." },
        cancelled: { type: "boolean", description: "True if the flight was cancelled instead of delayed." },
        noticeDays: { type: "number", description: "For a cancellation: days of advance notice given (14+ days = no compensation)." },
        carrierRegion: {
          type: "string",
          enum: ["UK", "EU", "OTHER"],
          description: "Where the operating airline is based. Only matters for flights INTO the UK/EU from elsewhere; a non-UK/EU airline arriving from outside is not covered. Defaults to UK.",
        },
        reason: { type: "string", description: "Optional airline-stated reason for the disruption (free text). Noted so the user can judge whether it is an extraordinary circumstance; it does not change the computed amount." },
      },
      required: ["from", "to"],
    },
  },
  {
    name: "list_airports",
    description: "List the supported airports: IATA code, city, name and region (UK / EU / OTHER). Use these codes as the from/to inputs of check_compensation.",
    inputSchema: { type: "object", properties: {} },
  },
];

const CAVEAT =
  "Verdict assumes the disruption was within the airline's control. No compensation is due for extraordinary circumstances (extreme weather, ATC strikes, security) — that cannot be derived from route data.";

function airportOut(iata) {
  const a = AIRPORTS[iata];
  return { iata, name: a.name, city: a.city, region: a.region };
}

function callTool(name, args, origin) {
  if (name === "list_airports") {
    return {
      count: AIRPORT_LIST.length,
      airports: AIRPORT_LIST.map((p) => ({ iata: p.iata, city: p.city, name: p.name, region: p.region })),
      note: "region (UK/EU/OTHER) sets the jurisdiction. Use the iata codes as from/to in check_compensation.",
    };
  }

  if (name === "check_compensation") {
    const from = String(args.from || "").toUpperCase().trim();
    const to = String(args.to || "").toUpperCase().trim();
    const a = AIRPORTS[from], b = AIRPORTS[to];
    if (!a) throw new Error(`Unknown departure IATA "${from}". Use list_airports for supported codes.`);
    if (!b) throw new Error(`Unknown arrival IATA "${to}". Use list_airports for supported codes.`);
    if (from === to) throw new Error("Departure and arrival must differ.");

    const cr = String(args.carrierRegion || "").toUpperCase();
    const carrierRegion = ["UK", "EU", "OTHER"].includes(cr) ? cr : "UK";
    const distanceKm = haversineKm(a, b);
    const cancelled = args.cancelled === true;

    // Exact dezelfde input-vorm als components/Calculator.jsx -> assess().
    const input = { departureRegion: a.region, arrivalRegion: b.region, carrierRegion, distanceKm };
    if (cancelled) {
      input.cancelled = true;
      input.noticeDays = Number(args.noticeDays) || 0;
    } else {
      input.delayHours = args.delayHours == null ? null : Number(args.delayHours);
    }

    const r = assess(input);

    const out = {
      route: { from: airportOut(from), to: airportOut(to), distanceKm, band: r.band || null },
      scenario: cancelled ? "cancellation" : "delay",
      jurisdiction: r.regime || null,
      eligible: r.eligible,
      caveat: CAVEAT,
      amountsVerified: VERIFIED,
      links: { calculator: `${origin}/#calculator`, claimLetter: `${origin}/claim-letter/` },
    };
    if (cancelled) out.noticeDays = Number(args.noticeDays) || 0;
    else out.delayHours = input.delayHours;
    if (args.reason) out.statedReason = String(args.reason);

    if (r.eligible === true) {
      out.amount = r.amount;
      out.currency = r.currency;
      out.formatted = `${r.symbol}${r.amount}`;
      if (r.reduced) out.reduced = "50% reduction: 3–4h delay on the longest (>3500 km) band.";
    } else {
      out.reasonCode = r.reasonCode;
    }
    return out;
  }

  throw new Error(`Unknown tool: ${name}`);
}

const ok = (id, result) => Response.json({ jsonrpc: "2.0", id, result }, { headers: cors() });
const rpcErr = (id, code, message, status = 200) =>
  Response.json({ jsonrpc: "2.0", id, error: { code, message } }, { status, headers: cors() });

// Enig entry-point voor worker.js. Geeft een complete Response terug (incl. CORS).
export async function handleMcpRequest(request, origin) {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors() });
  if (request.method !== "POST") return rpcErr(null, -32000, "This MCP server expects POST (JSON-RPC 2.0).", 405);

  let msg;
  try {
    msg = await request.json();
  } catch {
    return rpcErr(null, -32700, "Parse error");
  }
  const { id = null, method, params } = msg || {};

  // Notifications (no reply expected)
  if (typeof method === "string" && method.startsWith("notifications/")) {
    return new Response(null, { status: 202, headers: cors() });
  }

  try {
    if (method === "initialize") {
      return ok(id, {
        protocolVersion: params?.protocolVersion || PROTO,
        capabilities: { tools: {} },
        serverInfo: { name: "amiowed", version: "1.0.0" },
        instructions:
          "UK261/EU261 flight-compensation checker for the UK/EU market. Call check_compensation with IATA codes and the delay (or cancellation) to get eligibility, the amount and the jurisdiction. Always surface the extraordinary-circumstances caveat and point users to the free claim-letter link.",
      });
    }
    if (method === "ping") return ok(id, {});
    if (method === "tools/list") return ok(id, { tools: TOOLS });
    if (method === "tools/call") {
      const result = callTool(params?.name, params?.arguments || {}, origin);
      return ok(id, { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] });
    }
    return rpcErr(id, -32601, `Unknown method: ${method}`);
  } catch (e) {
    // Tool errors return as a result with isError, not as a protocol error.
    return ok(id, { content: [{ type: "text", text: `Error: ${e.message}` }], isError: true });
  }
}
