// Per-cause ("extraordinary circumstances") content for the reason pages.
// Each entry answers "is this extraordinary circumstances / am I owed?" for one common
// disruption cause, with the ACCURATE EU261/UK261 treatment and REAL citations only.
//
// Legal basis used (all real, verifiable):
//  - Regulation (EC) No 261/2004 — recital 14 (lists possible extraordinary circumstances:
//    meteorological conditions, strikes, security risks, unexpected flight safety shortfalls),
//    recital 15 (air traffic management decision), Art 4 (denied boarding), Art 5 incl. 5(3)
//    (extraordinary-circumstances defence to cancellation), Art 7 (fixed compensation amounts).
//  - ECJ/CJEU case law (retained in UK law for pre-2021 judgments, so UK261 reads the same):
//      Wallentin-Hermann v Alitalia, C-549/07 — technical problems inherent in normal activity
//        are NOT extraordinary.
//      van der Lans v KLM, C-257/14 — a premature/spontaneous component failure is still NOT
//        extraordinary.
//      Krüsemann and Others v TUIfly, Joined Cases C-195/17 (and joined) — a "wildcat strike"
//        of the airline's own staff after a surprise restructuring is NOT extraordinary.
//      Airhelp v Scandinavian Airlines (SAS), C-28/20 — a lawful strike by the airline's own
//        staff over pay/terms is part of normal activity, NOT extraordinary.
//      Folkerts v Air France, C-11/11 — on a single booking, compensation is owed where the
//        delay at the FINAL destination is 3+ hours, even if it arose on a connecting leg.
//      Sturgeon v Condor, Joined Cases C-402/07 & C-432/07 — a 3+ hour arrival delay is treated
//        like a cancellation for compensation.
//      Finnair v Lassooy, C-22/11 — extraordinary circumstances do NOT excuse denied-boarding
//        compensation.
//  - Montreal Convention 1999 — Art 17/19 govern BAGGAGE (a different regime from 261/2004);
//    the liability limit is set in Special Drawing Rights (SDR) and revised periodically.
//
// No invented case citations. Where no specific judgment is cited by number (ATC strikes), the
// page states the principle from the regulation's own text (recital 15) and flags the contrast
// with own-staff strikes — it does NOT attach a fake case number.
import { RULES } from "./rules.js";

const UK = RULES.UK261, EU = RULES.EU261;
const RANGE_UK = `${UK.symbol}${UK.bands.short}–${UK.symbol}${UK.bands.long}`;
const RANGE_EU = `${EU.symbol}${EU.bands.short}–${EU.symbol}${EU.bands.long}`;

// Shared note: the ECJ judgments below predate 1 Jan 2021 and were kept as "retained EU case
// law", so UK261 is interpreted the same way as EU261 on these points.
const RETAINED_NOTE =
  "These are European Court of Justice rulings on Regulation 261/2004. They predate 2021 and were retained in UK law, so UK261 is read the same way on this point.";

export const REASONS = [
  {
    slug: "weather",
    nav: "Weather",
    verdict: "usually-not",
    title: "Are you owed compensation for a weather delay?",
    h1: "Weather delays: are you owed compensation?",
    metaDescription:
      "Bad weather is usually an 'extraordinary circumstance' under EU261/UK261, so the airline normally owes no cash compensation — but it must still prove it, and your care and refund rights don't disappear.",
    short:
      "Weather that makes a flight unsafe is usually an extraordinary circumstance, so cash compensation is normally not due — but the airline has to prove it, and your right to care and re-routing stays.",
    lead:
      `If your flight was delayed or cancelled by weather, the honest answer is usually no cash compensation. Regulation 261/2004 lists "meteorological conditions incompatible with the operation of the flight" among the circumstances that can take the airline off the hook — so a flight grounded by a storm, heavy snow, fog or an ice event is normally outside the airline's control. That doesn't erase every right: you can still be owed care (meals, a hotel) and a refund or re-routing. (General information, not legal advice.)`,
    showAmounts: false,
    sections: [
      {
        h2: "Why weather is usually 'extraordinary'",
        paras: [
          `Recital 14 of Regulation (EC) 261/2004 names meteorological conditions incompatible with operating the flight as an example of an extraordinary circumstance. Article 5(3) is the actual defence: an airline doesn't have to pay the fixed compensation if the disruption was caused by extraordinary circumstances it could not have avoided even if it had taken all reasonable measures.`,
          `So genuinely severe weather — a closed runway, a grounded airport, conditions the aircraft can't fly in — normally means no compensation is due for the delay or cancellation itself.`,
        ],
      },
      {
        h2: "When a weather claim is still worth making",
        paras: [
          `"Weather" isn't an automatic get-out. The airline carries the burden of proof, and it has to show the weather actually hit your flight and that it took all reasonable measures. If other aircraft were taking off and landing around your slot, or the real cause was a knock-on from an earlier disruption the airline could have managed, the defence can fail. Keep the reason the airline gave you in writing and check it against what the airport was actually doing that day.`,
          `Separately from compensation, extreme weather does not cancel your right to care while you wait, or your right to a refund or re-routing if the flight is cancelled. Those apply regardless of the cause.`,
        ],
      },
    ],
    citations: [
      { ref: "Regulation (EC) 261/2004, recital 14", note: "lists meteorological conditions incompatible with the flight as a possible extraordinary circumstance." },
      { ref: "Regulation (EC) 261/2004, Article 5(3)", note: "the extraordinary-circumstances defence — the airline must have taken all reasonable measures." },
    ],
    retainedNote: false,
    crossLinks: ["atc-strike", "airline-strike", "technical-fault"],
    faqs: [
      { q: "Do I get compensation if my flight was cancelled due to weather?", a: "Usually not. Weather severe enough to make the flight unsafe is an extraordinary circumstance under Regulation 261/2004 (recital 14, Article 5(3)), so the fixed cash compensation normally isn't owed. You still keep your right to a refund or re-routing, and to care while you wait." },
      { q: "Can the airline always blame the weather?", a: "No. The airline has to prove the weather genuinely affected your flight and that it took all reasonable measures. If comparable flights operated around the same time, or the delay was really a knock-on the airline could have managed, a claim can still succeed. Get the stated reason in writing." },
      { q: "What am I still entitled to in a weather delay?", a: "Care — meals and refreshments, and a hotel plus transfers for an overnight wait — and, if the flight is cancelled, a full refund or re-routing. These rights do not depend on who was at fault." },
    ],
  },

  {
    slug: "airline-strike",
    nav: "Airline / staff strike",
    verdict: "usually-yes",
    title: "Airline staff strike: are you owed compensation?",
    h1: "Airline staff strikes: are you owed compensation?",
    metaDescription:
      "A strike by the airline's own staff (pilots, cabin crew) is usually NOT an extraordinary circumstance, so a 3+ hour delay or short-notice cancellation can still owe you EU261/UK261 compensation.",
    short:
      "A strike by the airline's own crew is usually treated as part of running an airline, not an extraordinary circumstance — so compensation can still be due.",
    lead:
      `If a strike by the airline's own staff — pilots or cabin crew — delayed your flight 3+ hours or got it cancelled on short notice, you may well be owed ${RANGE_UK} (UK261) or ${RANGE_EU} (EU261). The European Court has held that a strike by an airline's own workforce is part of the normal exercise of its business, not an "extraordinary circumstance" that lets it off paying. (General information, not legal advice.)`,
    showAmounts: true,
    sections: [
      {
        h2: "Why an own-staff strike usually still pays",
        paras: [
          `In Krüsemann and Others (Joined Cases C-195/17 and others), the Court held that a "wildcat strike" — staff calling in sick en masse after a surprise restructuring announcement — was not an extraordinary circumstance, because managing staff relations is inherent in running an airline.`,
          `In Airhelp v SAS (C-28/20) the Court went further: even a lawful, union-organised strike by the airline's own staff over pay and conditions is part of the airline's normal activity and is not, in itself, extraordinary. On that reasoning a 3+ hour delay or a short-notice cancellation caused by an own-staff strike can still carry compensation.`,
          RETAINED_NOTE,
        ],
      },
      {
        h2: "Where it's different: third-party strikes",
        paras: [
          `This is about the airline's own employees. A strike by people the airline doesn't control — air-traffic controllers, airport security or ground handlers — is treated differently and usually does count as outside the airline's control. If that's your situation, see the air-traffic-control strike page.`,
        ],
      },
    ],
    citations: [
      { ref: "Krüsemann and Others, Joined Cases C-195/17 (and joined cases)", note: "a wildcat strike of the airline's own staff is not an extraordinary circumstance." },
      { ref: "Airhelp v Scandinavian Airlines (SAS), C-28/20", note: "a lawful strike by the airline's own staff is part of normal activity, not extraordinary." },
      { ref: "Regulation (EC) 261/2004, Article 5(3) & Article 7", note: "the defence that does not apply here, and the fixed compensation amounts that then stand." },
    ],
    retainedNote: true,
    crossLinks: ["atc-strike", "technical-fault", "weather"],
    faqs: [
      { q: "Do I get compensation if a pilot or cabin-crew strike delayed my flight?", a: "Often yes. The European Court has treated strikes by an airline's own staff — including lawful union strikes over pay (Airhelp v SAS, C-28/20) and wildcat action (Krüsemann, C-195/17) — as part of normal airline operations, not extraordinary circumstances. A 3+ hour delay or short-notice cancellation can still owe you the fixed amount." },
      { q: "How much could I be owed for a strike delay?", a: `The usual distance-based amounts: ${RANGE_UK} under UK261 or ${RANGE_EU} under EU261, set by how far you were flying. Check your exact flight with the calculator.` },
      { q: "Is an air-traffic-control strike the same?", a: "No. A strike by people the airline doesn't employ — air-traffic control, airport staff — is usually outside its control and treated as extraordinary, so compensation is normally not due. See the ATC strike page." },
    ],
  },

  {
    slug: "atc-strike",
    nav: "ATC strike",
    verdict: "usually-not",
    title: "Air-traffic-control (ATC) strike: are you owed compensation?",
    h1: "ATC strikes: are you owed compensation?",
    metaDescription:
      "An air-traffic-control strike is normally outside the airline's control — an extraordinary circumstance under EU261/UK261 — so cash compensation is usually not due, though care and refund rights remain.",
    short:
      "An air-traffic-control strike is a third-party action outside the airline's control, so it's normally treated as extraordinary and no cash compensation is due.",
    lead:
      `If your flight was hit by an air-traffic-control (ATC) strike — French, Italian, Greek or anywhere en route — cash compensation is usually not due. ATC is run by national bodies, not the airline, so an ATC walkout is an action outside the airline's control. Your right to care while you wait, and to a refund or re-routing, still stands. (General information, not legal advice.)`,
    showAmounts: false,
    sections: [
      {
        h2: "Why an ATC strike is usually outside the airline's control",
        paras: [
          `Regulation 261/2004 anticipates this directly. Recital 15 says extraordinary circumstances can arise where an air-traffic-management decision in relation to a particular aircraft on a particular day causes a long delay or cancellation. An ATC strike is exactly that kind of third-party constraint — the airline can't fly through airspace that controllers have closed or throttled.`,
          `This is the mirror image of an own-staff strike. The distinction the European Court drew in Airhelp v SAS (C-28/20) is between the airline's own workforce (inherent in its business, so compensation can be due) and events the airline doesn't control. An ATC strike falls on the second side of that line.`,
        ],
      },
      {
        h2: "What you're still owed",
        paras: [
          `No compensation does not mean no rights. During the wait you're entitled to care — food, drink, and a hotel plus transfers for an overnight. If the flight is cancelled you can take a full refund or re-routing. And if the airline could reasonably have re-routed you sooner but didn't, that part may still be arguable. Keep the reason it gave you.`,
        ],
      },
    ],
    citations: [
      { ref: "Regulation (EC) 261/2004, recital 15", note: "an air-traffic-management decision affecting a specific flight can be an extraordinary circumstance." },
      { ref: "Regulation (EC) 261/2004, Article 5(3)", note: "the extraordinary-circumstances defence." },
      { ref: "Airhelp v Scandinavian Airlines (SAS), C-28/20", note: "cited for contrast — it distinguishes the airline's own staff from events it does not control." },
    ],
    retainedNote: true,
    // NOTE: no ATC-strike-specific case cited by number — the classification rests on recital 15
    // and the own-staff/third-party distinction, not an invented judgment.
    principleOnly: true,
    crossLinks: ["airline-strike", "weather", "missed-connection"],
    faqs: [
      { q: "Do I get compensation for an air-traffic-control strike?", a: "Usually not. ATC is run by national authorities, not the airline, so an ATC strike is a third-party action outside the airline's control — an extraordinary circumstance under Regulation 261/2004 (recital 15, Article 5(3)). The fixed cash compensation normally isn't due." },
      { q: "Why is an ATC strike treated differently from a pilot strike?", a: "Because the airline controls its own staff but not air-traffic controllers. The European Court treats strikes by the airline's own workforce as part of normal operations (Airhelp v SAS, C-28/20), while an ATC walkout is outside the airline's control." },
      { q: "What am I entitled to during an ATC strike?", a: "Care — meals and, for an overnight, a hotel and transfers — and, if the flight is cancelled, a refund or re-routing. These rights apply whatever the cause." },
    ],
  },

  {
    slug: "technical-fault",
    nav: "Technical / maintenance fault",
    verdict: "usually-yes",
    title: "Technical or maintenance fault: are you owed compensation?",
    h1: "Technical faults: are you owed compensation?",
    metaDescription:
      "A technical or maintenance problem is usually NOT an extraordinary circumstance — the ECJ in Wallentin-Hermann and van der Lans held routine technical faults are part of running an airline, so a 3+ hour delay can still owe you EU261/UK261 compensation.",
    short:
      "Routine technical and maintenance problems are inherent in operating aircraft, so they're usually not extraordinary — compensation can still be due.",
    lead:
      `If a technical or maintenance fault delayed your flight 3+ hours or caused a short-notice cancellation, you're often still owed ${RANGE_UK} (UK261) or ${RANGE_EU} (EU261). The European Court has been clear that technical problems which come up in the ordinary running of an airline are not "extraordinary circumstances". (General information, not legal advice.)`,
    showAmounts: true,
    sections: [
      {
        h2: "Why technical faults usually still pay",
        paras: [
          `In Wallentin-Hermann v Alitalia (C-549/07), the Court held that a technical problem that comes to light during maintenance, or because maintenance fell short, is inherent in the normal exercise of an air carrier's activity and is not an extraordinary circumstance.`,
          `In van der Lans v KLM (C-257/14), the Court confirmed this even for an unexpected, spontaneous failure of a component that was not flagged by earlier maintenance — a breakdown still counts as part of normal operations. So most engine, hydraulic, electrical or component faults keep the compensation on the table.`,
          RETAINED_NOTE,
        ],
      },
      {
        h2: "The narrow exceptions",
        paras: [
          `There are limited cases where a technical issue can be extraordinary: a hidden manufacturing defect revealed by the maker as affecting a whole fleet, or damage from an act of sabotage or terrorism. The Court mentioned these in Wallentin-Hermann as the kind of thing that sits outside normal operations. A routine fault is not one of them — so if the airline blames "a technical issue" in general terms, that's usually not enough to refuse you.`,
        ],
      },
    ],
    citations: [
      { ref: "Wallentin-Hermann v Alitalia, C-549/07", note: "technical problems inherent in normal operations are not extraordinary circumstances." },
      { ref: "van der Lans v KLM, C-257/14", note: "even an unexpected component failure is not extraordinary." },
      { ref: "Regulation (EC) 261/2004, Article 5(3) & Article 7", note: "the defence that usually fails here, and the fixed amounts that then apply." },
    ],
    retainedNote: true,
    crossLinks: ["airline-strike", "missed-connection", "weather"],
    faqs: [
      { q: "Do I get compensation for a technical-fault delay?", a: "Usually yes. The European Court held in Wallentin-Hermann (C-549/07) and van der Lans v KLM (C-257/14) that routine technical and maintenance problems are inherent in running an airline, not extraordinary circumstances. A 3+ hour arrival delay or short-notice cancellation can still owe you the fixed amount." },
      { q: "Can 'a technical problem' ever be an extraordinary circumstance?", a: "Only narrowly — for example a hidden manufacturing defect the maker identifies across a fleet, or sabotage. A routine component or engine fault is part of normal operations and does not excuse the airline." },
      { q: "How much is a technical-fault claim worth?", a: `The distance-based amounts: ${RANGE_UK} under UK261 or ${RANGE_EU} under EU261. Use the calculator for your exact flight.` },
    ],
  },

  {
    slug: "missed-connection",
    nav: "Missed connection",
    verdict: "depends",
    title: "Missed connection: are you owed compensation?",
    h1: "Missed connections: are you owed compensation?",
    metaDescription:
      "If your flights were on a single booking and you reached your final destination 3+ hours late because of a missed connection, EU261/UK261 compensation can be due — the ECJ in Folkerts measures the delay at the final destination.",
    short:
      "On a single booking, what counts is how late you reached your final destination — a missed connection that puts you 3+ hours behind can still owe you compensation.",
    lead:
      `Missed a connection and landed late? Whether you're owed turns on two things: were the flights on one booking, and how late did you reach your final destination. If they were booked together and you arrived 3+ hours behind, you can be owed ${RANGE_UK} (UK261) or ${RANGE_EU} (EU261) — even if the delay only happened on one leg. (General information, not legal advice.)`,
    showAmounts: true,
    sections: [
      {
        h2: "What the court actually measures",
        paras: [
          `In Folkerts v Air France (C-11/11), the Court held that compensation is owed where a passenger on connecting flights reaches the final destination with a delay of 3 hours or more — even if the first flight was delayed by less than that, and the real loss came from missing the connection. The clock that matters is arrival at your final destination, not the gate you missed.`,
          `This builds on Sturgeon v Condor (Joined Cases C-402/07 & C-432/07), which established that a 3+ hour arrival delay is treated like a cancellation for the purpose of compensation.`,
          RETAINED_NOTE,
        ],
      },
      {
        h2: "The single-booking line, and the cause",
        paras: [
          `This works when the connecting flights are on a single reservation. If you booked two separate tickets and the first ran late, the airline on the second leg generally has no duty to protect the connection — a key practical distinction.`,
          `As with any claim, the cause still has to be within the airline's control. If the missed connection traces back to a technical fault or crew issue, you're usually owed; if it traces back to weather or an ATC strike, usually not. The distance band is set by the whole journey to your final destination.`,
        ],
      },
    ],
    citations: [
      { ref: "Folkerts v Air France, C-11/11", note: "compensation is assessed on the delay at the final destination of connecting flights." },
      { ref: "Sturgeon v Condor, Joined Cases C-402/07 & C-432/07", note: "a 3+ hour arrival delay is treated like a cancellation for compensation." },
      { ref: "Regulation (EC) 261/2004, Article 7", note: "the fixed compensation amounts, set by distance to the final destination." },
    ],
    retainedNote: true,
    crossLinks: ["technical-fault", "airline-strike", "weather"],
    faqs: [
      { q: "Can I claim if I missed a connection and arrived late?", a: "Yes, if the flights were on a single booking and you reached your final destination 3+ hours late. The European Court held in Folkerts (C-11/11) that the delay is measured at the final destination, even if it arose on a connecting leg." },
      { q: "What if I booked the flights on separate tickets?", a: "Then the airline on the later leg generally isn't responsible for a connection you missed, so EU261/UK261 compensation for the missed connection usually won't apply. A single booking is what ties the legs together." },
      { q: "How is the amount decided for a missed connection?", a: `By the distance to your final destination across the whole journey: ${RANGE_UK} under UK261 or ${RANGE_EU} under EU261. Check your route in the calculator.` },
    ],
  },

  {
    slug: "denied-boarding",
    nav: "Overbooking & denied boarding",
    verdict: "usually-yes",
    title: "Overbooking & denied boarding: are you owed compensation?",
    h1: "Overbooking and denied boarding: are you owed compensation?",
    metaDescription:
      "If you were bumped from an overbooked flight against your will, EU261/UK261 compensation is due under Article 4 — and the ECJ in Finnair v Lassooy held extraordinary circumstances don't excuse denied boarding.",
    short:
      "Being bumped from an overbooked flight against your will is covered head-on by Article 4 — and the extraordinary-circumstances defence doesn't apply to it.",
    lead:
      `If you were turned away from a flight you'd checked in for because it was overbooked, denied boarding is covered directly by Regulation 261/2004. Involuntary denied boarding owes you the same fixed amounts — ${RANGE_UK} (UK261) or ${RANGE_EU} (EU261) — plus a refund or re-routing and care. And unlike a delay or cancellation, the airline can't hide behind "extraordinary circumstances". (General information, not legal advice.)`,
    showAmounts: true,
    sections: [
      {
        h2: "Denied boarding is covered head-on",
        paras: [
          `Article 4 of Regulation 261/2004 deals with denied boarding directly: if an airline bumps you against your will, Article 7 fixes the compensation — the same distance-based amounts as a cancellation — on top of your right to a refund or re-routing and to care.`,
          `Airlines must first ask for volunteers to give up seats in exchange for agreed benefits. If you volunteer and accept what's offered, that's a deal, not denied boarding. The fixed compensation is for being bumped involuntarily.`,
        ],
      },
      {
        h2: "No 'extraordinary circumstances' escape",
        paras: [
          `Here's the key difference from a delay or cancellation. In Finnair v Lassooy (C-22/11), the Court held that an airline cannot rely on extraordinary circumstances to refuse compensation for denied boarding — even where it reshuffled passengers after an earlier disruption. So the weather/strike defence that can defeat a delay claim does not defeat a denied-boarding claim.`,
          RETAINED_NOTE,
        ],
      },
    ],
    citations: [
      { ref: "Regulation (EC) 261/2004, Article 4", note: "governs denied boarding, including the duty to seek volunteers first." },
      { ref: "Regulation (EC) 261/2004, Article 7", note: "the fixed compensation amounts for involuntary denied boarding." },
      { ref: "Finnair v Lassooy, C-22/11", note: "extraordinary circumstances cannot excuse denied-boarding compensation." },
    ],
    retainedNote: true,
    crossLinks: ["technical-fault", "airline-strike", "missed-connection"],
    faqs: [
      { q: "Do I get compensation if I was bumped from an overbooked flight?", a: "Yes, if you were denied boarding involuntarily after checking in on time. Article 4 of Regulation 261/2004 covers it, with the same fixed amounts as a cancellation under Article 7, plus a refund or re-routing and care." },
      { q: "Can the airline refuse because of extraordinary circumstances?", a: "No. The European Court held in Finnair v Lassooy (C-22/11) that extraordinary circumstances do not excuse denied-boarding compensation — unlike with a delay or cancellation." },
      { q: "What if I volunteered to be bumped?", a: "Then it isn't involuntary denied boarding. If you agreed to give up your seat for the benefits the airline offered, that's the deal you accepted; the fixed compensation is for passengers bumped against their will." },
    ],
  },

  {
    slug: "delayed-baggage",
    nav: "Delayed / lost baggage",
    verdict: "different-law",
    title: "Delayed or lost baggage: are you owed compensation?",
    h1: "Delayed or lost baggage: are you owed anything?",
    metaDescription:
      "Baggage isn't covered by EU261/UK261 — it's governed by the Montreal Convention, which makes the airline liable for delayed, damaged or lost bags up to a limit set in Special Drawing Rights.",
    short:
      "Baggage is a different legal regime from flight-delay compensation — the Montreal Convention, not EU261/UK261, governs delayed, damaged or lost bags.",
    lead:
      `This one trips people up: delayed, damaged or lost baggage is not an EU261/UK261 matter. Those rules are about the flight being late or cancelled. Baggage is governed by a separate treaty, the Montreal Convention 1999, which makes the airline liable for your bag up to a set limit — a different claim, with a different basis and different amounts. (General information, not legal advice.)`,
    showAmounts: false,
    sections: [
      {
        h2: "A different regime: the Montreal Convention",
        paras: [
          `Under the Montreal Convention 1999, the airline is liable for destruction, loss, damage or delay of checked baggage (Articles 17 and 19). Liability for delay can be avoided only if the airline proves it took all reasonable measures. Compensation is for your actual proven loss — the cost of what was damaged or what you had to buy because your bag was late — up to a cap.`,
          `That cap is expressed in Special Drawing Rights (SDR), an IMF unit, and is revised periodically. The current baggage limit is in the region of 1,288 SDR per passenger (check the figure in force when you claim, as it is reviewed every few years). This is not the fixed EU261/UK261 cash amount — it's a reimbursement of your proven loss up to the cap.`,
        ],
      },
      {
        h2: "How to claim for a bag",
        paras: [
          `Report it before you leave the airport and get a Property Irregularity Report (PIR). There are tight deadlines under the Convention: for damaged baggage you generally have 7 days from receipt to complain in writing, and for delayed baggage 21 days from the day it was put at your disposal. Keep receipts for essentials you had to buy — that's what a delay claim reimburses.`,
          `A late or cancelled flight and a lost bag are two separate claims. You can be owed EU261/UK261 for the flight and, separately, a Montreal Convention baggage claim for the bag.`,
        ],
      },
    ],
    citations: [
      { ref: "Montreal Convention 1999, Articles 17 & 19", note: "airline liability for lost, damaged or delayed baggage." },
      { ref: "Montreal Convention 1999, Article 22", note: "the baggage liability limit, expressed in Special Drawing Rights and revised periodically." },
    ],
    retainedNote: false,
    crossLinks: ["missed-connection", "technical-fault", "weather"],
    faqs: [
      { q: "Does EU261 or UK261 cover lost or delayed baggage?", a: "No. EU261/UK261 is about the flight being delayed or cancelled. Baggage is covered by a separate treaty, the Montreal Convention 1999, which makes the airline liable for your bag up to a set limit." },
      { q: "How much can I claim for a delayed or lost bag?", a: "Your actual proven loss — damaged items, or essentials you had to buy while the bag was missing — up to a cap set in Special Drawing Rights under the Montreal Convention (in the region of 1,288 SDR per passenger; confirm the figure in force when you claim). Keep your receipts." },
      { q: "What should I do first if my bag is delayed or lost?", a: "Report it at the airport before you leave and get a Property Irregularity Report (PIR). Then claim in writing within the Convention deadlines — generally 7 days for damaged baggage and 21 days for delayed baggage." },
    ],
  },
];

export function allReasonSlugs() {
  return REASONS.map((r) => r.slug);
}

export function findReason(slug) {
  return REASONS.find((r) => r.slug === slug) || null;
}
