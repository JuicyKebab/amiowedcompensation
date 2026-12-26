// Cloudflare Worker. Alleen /api/flight-status draait hier; al het andere valt door naar
// de statische assets (out/). De AeroDataBox-key staat als Worker-secret (env.AERODATABOX_KEY)
// en verlaat de server nooit richting de client.
import { handleMcpRequest } from "./lib/mcp.js";

const ADB_HOST = "aerodatabox.p.rapidapi.com";

// site-xray (27 okt) vond: amiowedcompensation.com had GEEN securityheaders
// (geen HSTS/CSP/X-Frame-Options/X-Content-Type-Options/Referrer-Policy) terwijl
// alle andere Cloudflare-Worker-sites (o.a. dealoco.be) die wel hebben.
const SECURITY_HEADERS = {
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "geolocation=(), camera=(), microphone=()",
};

// De calculator-widget onder /embed/eu261 is bedoeld om op andere sites te iframen:
// daar geen X-Frame-Options (DENY blokkeerde elke embed). Rest van de site blijft DENY.
const FRAMEABLE = /^\/embed\/(eu261|uk-airport-delays)(\/|\.html)?$/;

function withSecurityHeaders(res, pathname = "") {
  const headers = new Headers(res.headers);
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) headers.set(k, v);
  if (FRAMEABLE.test(pathname)) headers.delete("X-Frame-Options");
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}

// GSC (27 okt) vond "jet2 delay compensation" rankend op TWEE eigen pagina's
// (jet2-flight-cancellation-compensation pos 66, jet2-flight-delay-compensation
// pos 56) -- klassieke cannibalisatie. lib/content.js bouwt beide varianten uit
// dezelfde template (enkel delayed/cancelled woordwissel + identieke
// compensatietabel), dus Google ziet ze terecht als near-duplicate. Dit patroon
// zit potentieel in elk airline-paar in data/airlines.js, maar enkel voor jet2
// is er GSC-bewijs -- scope bewust beperkt tot jet2, niet de hele template
// herschrijven. 301 consolideert naar de sterkere delay-variant.
const REDIRECTS = {
  "/jet2-flight-cancellation-compensation/": "/jet2-flight-delay-compensation/",
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // One canonical origin: https + apex. GSC showed http:// served as a separate
    // 200 page, and www did not resolve at all.
    if (url.protocol === "http:" || url.hostname === "www.amiowedcompensation.com") {
      url.protocol = "https:";
      url.hostname = "amiowedcompensation.com";
      return Response.redirect(url.toString(), 301);
    }
    const cancel = url.pathname.match(/^\/([a-z0-9-]+)-flight-cancellation-compensation\/?$/);
    if (cancel) return Response.redirect(new URL(`/${cancel[1]}-flight-delay-compensation/`, url).toString(), 301);
    const target = REDIRECTS[url.pathname];
    if (target) return Response.redirect(new URL(target, url).toString(), 301);
    // trailingSlash export: the assets layer answers /page with a temporary 307,
    // so GSC kept /claim-letter and /claim-letter/ apart. Make it permanent.
    // Skip files (last segment has a dot), the dynamic endpoints and /embed/*:
    // the widgets are flat public/embed/*.html files whose live iframe snippets
    // use the slashless URL, so a slash there could loop with the assets layer.
    const last = url.pathname.split("/").pop();
    const skip = url.pathname === "/mcp" || /^\/(api|embed)\//.test(url.pathname);
    if (last && !last.includes(".") && !skip) {
      url.pathname += "/";
      return Response.redirect(url.toString(), 301);
    }
    // MCP-server (JSON-RPC over POST). Dynamisch -> kan niet in de statische Next-export, dus hier.
    if (url.pathname === "/mcp" || url.pathname === "/mcp/") {
      return withSecurityHeaders(await handleMcpRequest(request, url.origin));
    }
    const res = url.pathname === "/api/flight-status"
      ? await flightStatus(url, env)
      : await env.ASSETS.fetch(request);
    return withSecurityHeaders(res, url.pathname);
  },
};

// GET /api/flight-status?flight=BA432&date=2026-10-01
// Geeft een genormaliseerd statusobject terug; de eligibility-rekenlogica zit client/SSG-side
// in lib/engine.js (zelfde functie als de handmatige calculator).
async function flightStatus(url, env) {
  const flight = (url.searchParams.get("flight") || "").trim().toUpperCase().replace(/\s+/g, "");
  const date = (url.searchParams.get("date") || "").trim(); // YYYY-MM-DD
  const json = (body, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { "content-type": "application/json", "cache-control": "public, max-age=300" },
    });

  if (!/^[A-Z0-9]{2,8}$/.test(flight) || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return json({ error: "bad_request", message: "flight (e.g. BA432) and date (YYYY-MM-DD) required" }, 400);
  }
  if (!env.AERODATABOX_KEY) return json({ error: "not_configured" }, 503);

  // AeroDataBox bewaart ~180 dagen historie; oudere datums kunnen leeg terugkomen -> client valt
  // dan terug op handmatige invoer.
  const api = `https://${ADB_HOST}/flights/number/${encodeURIComponent(flight)}/${date}?withAircraftImage=false&withLocation=false`;
  let res;
  try {
    res = await fetch(api, { headers: { "x-rapidapi-key": env.AERODATABOX_KEY, "x-rapidapi-host": ADB_HOST } });
  } catch {
    return json({ error: "upstream_unreachable" }, 502);
  }
  if (res.status === 204 || res.status === 404) return json({ found: false });
  if (!res.ok) return json({ error: "upstream_error", status: res.status }, 502);

  const data = await res.json().catch(() => null);
  const leg = Array.isArray(data) ? data[0] : data?.[0] || data;
  if (!leg) return json({ found: false });

  const dep = leg.departure || {};
  const arr = leg.arrival || {};
  // AeroDataBox-tijden zien er uit als "2026-09-01 14:30Z" (spatie i.p.v. 'T') -> normaliseren.
  const parse = (t) => (t ? new Date(String(t).replace(" ", "T")) : null);
  const schedRaw = arr.scheduledTime?.utc || null;
  // Werkelijke aankomst: runwayTime (geland) voor revisedTime (schatting). Er is GEEN actualTime.
  const actualRaw = arr.runwayTime?.utc || arr.revisedTime?.utc || null;
  const sched = parse(schedRaw);
  const actual = parse(actualRaw);
  let delayMinutes = null;
  if (sched && actual && !isNaN(sched) && !isNaN(actual)) {
    delayMinutes = Math.round((actual - sched) / 60000);
  }

  return json({
    found: true,
    flight,
    date,
    status: leg.status || null,
    cancelled: /cancel/i.test(leg.status || ""),
    departureIata: dep.airport?.iata || null,
    arrivalIata: arr.airport?.iata || null,
    scheduledArrivalUtc: schedRaw,
    actualArrivalUtc: actualRaw,
    delayMinutes,
  });
}
