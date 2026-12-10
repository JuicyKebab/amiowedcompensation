// Per-airline ADR (Alternative Dispute Resolution) mapping for the UK escalation route.
//
// WHY THIS FILE: when an airline rejects a UK261/EU261 claim, the next step is the airline's
// CAA-approved ADR body — but which body depends on the airline. There are two CAA-approved
// schemes: AviationADR (run by Consumer Dispute Resolution Ltd / CDRL) and CEDR. Airlines that
// belong to neither are handled by the CAA's Passenger Advice and Complaints Team (PACT), which
// can review a complaint but cannot make a binding decision.
//
// SOURCING RULE (no guessing): every airline below is classified from a primary/named source
// checked this session. Airlines not named on either scheme's own member list are recorded as
// "pact" ONLY where the CAA's own published passenger-complaints data lists their ADR entity as
// PACT. Anything genuinely unverifiable would be marked "unverified" (shown as "check with the
// airline") rather than guessed — no airline currently needs that fallback.
//
// Verified in session on 2026-11-30 against:
//  - AviationADR member list: https://www.aviationadr.org.uk/which-airlines-are-members-of-an-adr-scheme/
//  - CEDR aviation scheme:    https://www.cedr-assist.com/consumer/aviation/overview/
//  - CAA ADR guidance:        https://www.caa.co.uk/air-passengers/travel-problems-and-rights/travel-complaints/alternative-dispute-resolution/
//  - CAA passenger-complaints data (airline -> ADR entity / PACT), FY25 quarterly tables
//  - British Airways change:  https://www.paddleyourownkanoo.com/2026/11/04/british-airways-is-dumping-an-arbitration-service-that-made-it-pay-5-million-in-compensation-in-one-year/

export const SCHEMES = {
  aviationadr: {
    key: "aviationadr",
    name: "AviationADR",
    full: "AviationADR (run by Consumer Dispute Resolution Ltd)",
    url: "https://www.aviationadr.org.uk/",
    approved: true,
  },
  cedr: {
    key: "cedr",
    name: "CEDR",
    full: "Centre for Effective Dispute Resolution (CEDR)",
    url: "https://www.cedr-assist.com/consumer/aviation/overview/",
    approved: true,
  },
  pact: {
    key: "pact",
    name: "CAA PACT",
    full: "no approved ADR scheme: Passenger Advice and Complaints Team (PACT) at the CAA",
    url: "https://www.caa.co.uk/air-passengers/travel-problems-and-rights/travel-complaints/how-the-caa-can-help/",
    approved: false,
  },
  unverified: {
    key: "unverified",
    name: "Check with the airline",
    full: "we could not verify an approved ADR scheme for this airline: ask the airline which body handles its complaints",
    url: "https://www.caa.co.uk/air-passengers/travel-problems-and-rights/travel-complaints/alternative-dispute-resolution/",
    approved: false,
  },
};

// slug matches data/airlines.js. scheme = key in SCHEMES. source = primary citation for the row.
export const ADR_MAP = {
  "british-airways": {
    scheme: "aviationadr",
    source: "https://www.aviationadr.org.uk/complaints-process/airline-and-airport-members-aviationadr/",
    note:
      "British Airways moved from CEDR to AviationADR: new complaints go to AviationADR, while CEDR finishes cases registered before 1 December 2026.",
    changeSource: "https://www.cedr-assist.com/consumer/aviation/overview/",
  },
  ryanair: { scheme: "aviationadr", source: "https://www.aviationadr.org.uk/which-airlines-are-members-of-an-adr-scheme/" },
  easyjet: { scheme: "aviationadr", source: "https://www.aviationadr.org.uk/which-airlines-are-members-of-an-adr-scheme/" },
  jet2: {
    scheme: "pact",
    source: "https://www.caa.co.uk/air-passengers/travel-problems-and-rights/travel-complaints/how-the-caa-can-help/",
    note:
      "Jet2 is not a member of either approved ADR scheme: participation is voluntary. The CAA's PACT team can review a Jet2 complaint but cannot issue a binding decision, so small claims may be the route if the airline won't budge.",
  },
  tui: { scheme: "aviationadr", source: "https://www.aviationadr.org.uk/which-airlines-are-members-of-an-adr-scheme/" },
  "wizz-air": { scheme: "aviationadr", source: "https://www.aviationadr.org.uk/which-airlines-are-members-of-an-adr-scheme/" },
  "virgin-atlantic": { scheme: "aviationadr", source: "https://www.aviationadr.org.uk/which-airlines-are-members-of-an-adr-scheme/" },
  lufthansa: {
    scheme: "pact",
    source: "https://www.caa.co.uk/air-passengers/travel-problems-and-rights/travel-complaints/how-the-caa-can-help/",
    note: "Not a member of an approved UK ADR scheme: the CAA's published complaints data records its entity as PACT, which reviews complaints but cannot make a binding decision.",
  },
  emirates: {
    scheme: "pact",
    source: "https://www.caa.co.uk/air-passengers/travel-problems-and-rights/travel-complaints/how-the-caa-can-help/",
    note: "Not a member of an approved UK ADR scheme: the CAA's published complaints data records its entity as PACT, which reviews complaints but cannot make a binding decision. Note UK261/EU261 only covers Emirates flights departing a UK/EU airport.",
  },
  "aer-lingus": {
    scheme: "pact",
    source: "https://www.caa.co.uk/air-passengers/travel-problems-and-rights/travel-complaints/how-the-caa-can-help/",
    note: "Not a member of an approved UK ADR scheme: the CAA's published complaints data records its entity as PACT, which reviews complaints but cannot make a binding decision.",
  },
  klm: { scheme: "aviationadr", source: "https://www.aviationadr.org.uk/which-airlines-are-members-of-an-adr-scheme/" },
  // Added 10 Dec 2026, checked against the AviationADR members page and CEDR's companies-covered list.
  // Not on either list (American, United, Qatar, Loganair, Vueling, Iberia): left out, so they show "check with the airline".
  "air-france": { scheme: "aviationadr", source: "https://www.aviationadr.org.uk/complaints-process/airline-and-airport-members-aviationadr/" },
  delta: { scheme: "aviationadr", source: "https://www.aviationadr.org.uk/complaints-process/airline-and-airport-members-aviationadr/" },
  "turkish-airlines": { scheme: "aviationadr", source: "https://www.aviationadr.org.uk/complaints-process/airline-and-airport-members-aviationadr/" },
  sas: {
    scheme: "aviationadr",
    source: "https://www.aviationadr.org.uk/complaints-process/airline-and-airport-members-aviationadr/",
    note: "SAS moved from CEDR to AviationADR: new complaints go to AviationADR, while CEDR finishes cases registered before 1 December 2026.",
  },
};

export function getAirlineAdr(slug) {
  const row = ADR_MAP[slug];
  if (!row) return { scheme: SCHEMES.unverified, source: SCHEMES.unverified.url, changing: false, note: "" };
  return { ...row, scheme: SCHEMES[row.scheme] || SCHEMES.unverified };
}
