// Genereert per airline x scenario UNIEKE content uit de registry + regels. Dated + bronvermeld.
// Elke pagina heeft airline-specifieke secties (type, hubs, carrier-regime-nuance, eigen claim-link)
// bovenop de gedeelde referentie-tabel -> breekt de pSEO-template (geen 93% duplicatie meer).
// Openers roteren deterministisch (pick op slug+scenario) zodat geen twee pagina's identiek beginnen.
import { RULES, VERIFIED } from "./rules.js";

const UK = RULES.UK261, EU = RULES.EU261;
const RANGE_UK = `${UK.symbol}${UK.bands.short}–${UK.symbol}${UK.bands.long}`;
const RANGE_EU = `${EU.symbol}${EU.bands.short}–${EU.symbol}${EU.bands.long}`;

export function scenarioWord(scenario) {
  return scenario === "cancellation" ? "cancelled" : "delayed or cancelled";
}

// Stabiele keuze uit een lijst, zodat dezelfde pagina altijd dezelfde variant krijgt
// maar airlines/scenario's onderling verschillen.
function pick(seed, arr) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return arr[h % arr.length];
}

function hubsLine(a) {
  if (!a.hubs?.length) return "";
  const h = a.hubs.length === 1 ? a.hubs[0] : `${a.hubs.slice(0, -1).join(", ")} and ${a.hubs[a.hubs.length - 1]}`;
  return `${a.name} mainly flies from ${h}.`;
}

export function buildAirlinePage(airline, scenario) {
  const a = airline.name;
  const delayed = scenarioWord(scenario);
  const trigger =
    scenario === "cancellation"
      ? "cancelled with less than 14 days' notice"
      : "delayed 3 hours or more on arrival, or cancelled with less than 14 days' notice";
  const noun = scenario === "cancellation" ? "cancellation" : "delay";
  const hubs = hubsLine(airline);

  // No year in the title: it was hardcoded and would read as stale from 1 January.
  // One page per airline covers delays and cancellations; keep "<airline> delay compensation" intact.
  const title = `${a} delay compensation and cancellations: how much you can claim`;
  const description = `Was your ${a} flight ${delayed}? ${a} is ${airline.type}. Check if you're owed ${RANGE_UK} (UK261) or ${RANGE_EU} (EU261), how much, and how to claim for free.`;
  const h1 = `${a} flight delay and cancellation compensation`;

  // Airline-specifieke intro, 3 roterende openers (type + hubs + regime-nuance). Alle cijfers/feiten
  // identiek; alleen ritme en volgorde verschillen zodat pagina's niet identiek beginnen.
  const leads = [
    `${a} is ${airline.type}. If your flight was ${trigger} and it departed the UK or the EU, you're usually owed ${RANGE_UK} under UK261 or ${RANGE_EU} under EU261: the figure tracks how far you were flying. What takes it off the table is a cause outside the airline's control, an "extraordinary circumstance". ${hubs} (As of ${VERIFIED}.)`,
    `Was your ${a} flight ${trigger}? If it left the UK or the EU, that generally puts ${RANGE_UK} under UK261 or ${RANGE_EU} under EU261 within reach, with the exact amount set by distance, unless the cause sat outside the airline's control. ${a} is ${airline.type}. ${hubs} (As of ${VERIFIED}.)`,
    `${RANGE_UK} under UK261, or ${RANGE_EU} under EU261: that's the range in play when a ${a} flight is ${trigger} on a departure from the UK or the EU. Distance decides which figure applies, and the only thing that voids it is a cause the airline couldn't control. ${a} is ${airline.type}. ${hubs} (As of ${VERIFIED}.)`,
  ];
  const lead = pick(`${airline.slug}-${scenario}-lead`, leads);

  // Grootste differentiator: carrier-specifieke regime-uitleg (uit de registry, feitelijk).
  const regimeNote = airline.note;

  const claimLine = `Doing it yourself costs nothing. Write to ${a} (its customer-service or flight-disruption page is at ${airline.site}), quote UK261 or EU261, add your flight details, and send it. If the airline refuses, take it to the CAA in the UK or the national enforcement body in the relevant EU country. Would rather not deal with the paperwork? A claim agency will run it for a success fee, typically 15–35% of the payout.`;

  const faqs = [
    {
      q: `Am I entitled to compensation for a ${delayed} ${a} flight?`,
      a: `Most likely, as long as you reached your final destination 3+ hours late or the flight was cancelled with under 14 days' notice, it departed the UK (UK261) or the EU (EU261), and the cause was within ${a}'s control. ${a} is ${airline.type}, so this covers its usual routes out of ${airline.hubs?.[0] || "its hubs"}.`,
    },
    {
      q: `What if ${a} cancelled my flight?`,
      a: `If ${a} told you less than 14 days before departure, you're usually owed the same fixed amount you'd get for a 3-hour delay. The exception is when the replacement it offered stayed close to your original times: within 1 hour earlier and 2 hours later with under 7 days' notice, or 2 hours earlier and 4 hours later with 7 to 13 days' notice. However much notice you had, you can pick a full refund or a replacement flight, and the airline owes you meals and a hotel while you wait.`,
    },
    {
      q: `Does UK261 or EU261 apply to ${a}?`,
      a: regimeNote,
    },
    {
      q: `How much compensation can I get for a ${delayed} ${a} flight?`,
      a: `The amount is fixed by distance, not by what you paid. UK261 pays ${UK.symbol}${UK.bands.short} up to 1,500 km, ${UK.symbol}${UK.bands.medium} for 1,500–3,500 km and ${UK.symbol}${UK.bands.long} over 3,500 km; EU261 pays ${EU.symbol}${EU.bands.short} / ${EU.symbol}${EU.bands.medium} / ${EU.symbol}${EU.bands.long} across the same bands. A 3–4 hour delay on the longest band can be halved. Verified ${VERIFIED}.`,
    },
    {
      q: `What if my ${a} ${noun} was caused by weather or a strike?`,
      a: `Then it turns on the cause. An extraordinary circumstance outside ${a}'s control (extreme weather, an air-traffic-control strike, a security risk) means nothing is due. A cause the airline could control, such as a routine technical fault or crew scheduling, still pays. Check the reason ${a} gives before you claim.`,
    },
    {
      q: `Which airports does ${a} fly from?`,
      a: `${hubs} The airport itself doesn't change what you're owed. That comes down to the distance band and whether the flight departed the UK or the EU.`,
    },
    {
      q: `How do I claim compensation from ${a}?`,
      a: claimLine,
    },
  ];

  return { title, description, h1, lead, regimeNote, hubsLine: hubs, claimLine, faqs };
}
