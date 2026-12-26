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
      "Bad weather is usually an 'extraordinary circumstance' under EU261/UK261, so the airline normally owes no cash compensation, but it must still prove it, and your care and refund rights don't disappear.",
    short:
      "Weather that makes a flight unsafe is usually an extraordinary circumstance, so cash compensation is normally not due, but the airline has to prove it, and your right to care and re-routing stays.",
    lead:
      `If your flight was delayed or cancelled by weather, the honest answer is usually no cash compensation. Regulation 261/2004 lists "meteorological conditions incompatible with the operation of the flight" among the circumstances that can take the airline off the hook, so a flight grounded by a storm, heavy snow, fog or an ice event is normally outside the airline's control. That doesn't erase every right: you can still be owed care (meals, a hotel) and a refund or re-routing. (General information, not legal advice.)`,
    showAmounts: false,
    sections: [
      {
        h2: "Why weather is usually 'extraordinary'",
        paras: [
          `Recital 14 of Regulation (EC) 261/2004 names meteorological conditions incompatible with operating the flight as an example of an extraordinary circumstance. Article 5(3) is the actual defence: an airline doesn't have to pay the fixed compensation if the disruption was caused by extraordinary circumstances it could not have avoided even if it had taken all reasonable measures.`,
          `So genuinely severe weather (a closed runway, a grounded airport, conditions the aircraft can't fly in) normally means no compensation is due for the delay or cancellation itself.`,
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
      { ref: "Regulation (EC) 261/2004, Article 5(3)", note: "the extraordinary-circumstances defence: the airline must have taken all reasonable measures." },
    ],
    retainedNote: false,
    crossLinks: ["atc-strike", "airline-strike", "technical-fault"],
    faqs: [
      { q: "Do I get compensation if my flight was cancelled due to weather?", a: "Usually not. Weather severe enough to make the flight unsafe is an extraordinary circumstance under Regulation 261/2004 (recital 14, Article 5(3)), so the fixed cash compensation normally isn't owed. You still keep your right to a refund or re-routing, and to care while you wait." },
      { q: "Can the airline always blame the weather?", a: "No. The airline has to prove the weather genuinely affected your flight and that it took all reasonable measures. If comparable flights operated around the same time, or the delay was really a knock-on the airline could have managed, a claim can still succeed. Get the stated reason in writing." },
      { q: "What am I still entitled to in a weather delay?", a: "Care (meals and refreshments, and a hotel plus transfers for an overnight wait) and, if the flight is cancelled, a full refund or re-routing. These rights do not depend on who was at fault." },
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
      "A strike by the airline's own crew is usually treated as part of running an airline, not an extraordinary circumstance, so compensation can still be due.",
    lead:
      `If a strike by the airline's own staff (pilots or cabin crew) delayed your flight 3+ hours or got it cancelled on short notice, you may well be owed ${RANGE_UK} (UK261) or ${RANGE_EU} (EU261). The European Court has held that a strike by an airline's own workforce is part of the normal exercise of its business, not an "extraordinary circumstance" that lets it off paying. (General information, not legal advice.)`,
    showAmounts: true,
    sections: [
      {
        h2: "Why an own-staff strike usually still pays",
        paras: [
          `In Krüsemann and Others (Joined Cases C-195/17 and others), the Court held that a "wildcat strike" (staff calling in sick en masse after a surprise restructuring announcement) was not an extraordinary circumstance, because managing staff relations is inherent in running an airline.`,
          `In Airhelp v SAS (C-28/20) the Court went further: even a lawful, union-organised strike by the airline's own staff over pay and conditions is part of the airline's normal activity and is not, in itself, extraordinary. On that reasoning a 3+ hour delay or a short-notice cancellation caused by an own-staff strike can still carry compensation.`,
          RETAINED_NOTE,
        ],
      },
      {
        h2: "Where it's different: third-party strikes",
        paras: [
          `This is about the airline's own employees. A strike by people the airline doesn't control (air-traffic controllers, airport security or ground handlers) is treated differently and usually does count as outside the airline's control. If that's your situation, see the air-traffic-control strike page.`,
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
      { q: "Do I get compensation if a pilot or cabin-crew strike delayed my flight?", a: "Often yes. The European Court has treated strikes by an airline's own staff, including lawful union strikes over pay (Airhelp v SAS, C-28/20) and wildcat action (Krüsemann, C-195/17), as part of normal airline operations, not extraordinary circumstances. A 3+ hour delay or short-notice cancellation can still owe you the fixed amount." },
      { q: "How much could I be owed for a strike delay?", a: `The usual distance-based amounts: ${RANGE_UK} under UK261 or ${RANGE_EU} under EU261, set by how far you were flying. Check your exact flight with the calculator.` },
      { q: "Is an air-traffic-control strike the same?", a: "No. A strike by people the airline doesn't employ (air-traffic control, airport staff) is usually outside its control and treated as extraordinary, so compensation is normally not due. See the ATC strike page." },
    ],
  },

  {
    slug: "atc-strike",
    nav: "ATC strike",
    verdict: "usually-not",
    title: "Air-traffic-control (ATC) strike: are you owed compensation?",
    h1: "ATC strikes: are you owed compensation?",
    metaDescription:
      "An air-traffic-control strike is normally outside the airline's control (an extraordinary circumstance under EU261/UK261), so cash compensation is usually not due, though care and refund rights remain.",
    short:
      "An air-traffic-control strike is a third-party action outside the airline's control, so it's normally treated as extraordinary and no cash compensation is due.",
    lead:
      `If your flight was hit by an air-traffic-control (ATC) strike (French, Italian, Greek or anywhere en route), cash compensation is usually not due. ATC is run by national bodies, not the airline, so an ATC walkout is an action outside the airline's control. Your right to care while you wait, and to a refund or re-routing, still stands. (General information, not legal advice.)`,
    showAmounts: false,
    sections: [
      {
        h2: "Why an ATC strike is usually outside the airline's control",
        paras: [
          `Regulation 261/2004 anticipates this directly. Recital 15 says extraordinary circumstances can arise where an air-traffic-management decision in relation to a particular aircraft on a particular day causes a long delay or cancellation. An ATC strike is exactly that kind of third-party constraint: the airline can't fly through airspace that controllers have closed or throttled.`,
          `This is the mirror image of an own-staff strike. The distinction the European Court drew in Airhelp v SAS (C-28/20) is between the airline's own workforce (inherent in its business, so compensation can be due) and events the airline doesn't control. An ATC strike falls on the second side of that line.`,
        ],
      },
      {
        h2: "What you're still owed",
        paras: [
          `No compensation does not mean no rights. During the wait you're entitled to care: food, drink, and a hotel plus transfers for an overnight. If the flight is cancelled you can take a full refund or re-routing. And if the airline could reasonably have re-routed you sooner but didn't, that part may still be arguable. Keep the reason it gave you.`,
        ],
      },
    ],
    citations: [
      { ref: "Regulation (EC) 261/2004, recital 15", note: "an air-traffic-management decision affecting a specific flight can be an extraordinary circumstance." },
      { ref: "Regulation (EC) 261/2004, Article 5(3)", note: "the extraordinary-circumstances defence." },
      { ref: "Airhelp v Scandinavian Airlines (SAS), C-28/20", note: "cited for contrast. It distinguishes the airline's own staff from events it does not control." },
    ],
    retainedNote: true,
    // NOTE: no ATC-strike-specific case cited by number — the classification rests on recital 15
    // and the own-staff/third-party distinction, not an invented judgment.
    principleOnly: true,
    crossLinks: ["airline-strike", "weather", "missed-connection"],
    faqs: [
      { q: "Do I get compensation for an air-traffic-control strike?", a: "Usually not. ATC is run by national authorities, not the airline, so an ATC strike is a third-party action outside the airline's control: an extraordinary circumstance under Regulation 261/2004 (recital 15, Article 5(3)). The fixed cash compensation normally isn't due." },
      { q: "Why is an ATC strike treated differently from a pilot strike?", a: "Because the airline controls its own staff but not air-traffic controllers. The European Court treats strikes by the airline's own workforce as part of normal operations (Airhelp v SAS, C-28/20), while an ATC walkout is outside the airline's control." },
      { q: "What am I entitled to during an ATC strike?", a: "Care (meals and, for an overnight, a hotel and transfers) and, if the flight is cancelled, a refund or re-routing. These rights apply whatever the cause." },
    ],
  },

  {
    slug: "technical-fault",
    nav: "Technical / maintenance fault",
    verdict: "usually-yes",
    title: "Technical or maintenance fault: are you owed compensation?",
    h1: "Technical faults: are you owed compensation?",
    metaDescription:
      "A technical or maintenance problem is usually NOT an extraordinary circumstance: the ECJ in Wallentin-Hermann and van der Lans held routine technical faults are part of running an airline, so a 3+ hour delay can still owe you EU261/UK261 compensation.",
    short:
      "Routine technical and maintenance problems are inherent in operating aircraft, so they're usually not extraordinary: compensation can still be due.",
    lead:
      `If a technical or maintenance fault delayed your flight 3+ hours or caused a short-notice cancellation, you're often still owed ${RANGE_UK} (UK261) or ${RANGE_EU} (EU261). The European Court has been clear that technical problems which come up in the ordinary running of an airline are not "extraordinary circumstances". (General information, not legal advice.)`,
    showAmounts: true,
    sections: [
      {
        h2: "Why technical faults usually still pay",
        paras: [
          `In Wallentin-Hermann v Alitalia (C-549/07), the Court held that a technical problem that comes to light during maintenance, or because maintenance fell short, is inherent in the normal exercise of an air carrier's activity and is not an extraordinary circumstance.`,
          `In van der Lans v KLM (C-257/14), the Court confirmed this even for an unexpected, spontaneous failure of a component that was not flagged by earlier maintenance: a breakdown still counts as part of normal operations. So most engine, hydraulic, electrical or component faults keep the compensation on the table.`,
          RETAINED_NOTE,
        ],
      },
      {
        h2: "The narrow exceptions",
        paras: [
          `There are limited cases where a technical issue can be extraordinary: a hidden manufacturing defect revealed by the maker as affecting a whole fleet, or damage from an act of sabotage or terrorism. The Court mentioned these in Wallentin-Hermann as the kind of thing that sits outside normal operations. A routine fault is not one of them, so if the airline blames "a technical issue" in general terms, that's usually not enough to refuse you.`,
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
      { q: "Can 'a technical problem' ever be an extraordinary circumstance?", a: "Only narrowly, for example a hidden manufacturing defect the maker identifies across a fleet, or sabotage. A routine component or engine fault is part of normal operations and does not excuse the airline." },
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
      "If your flights were on a single booking and you reached your final destination 3+ hours late because of a missed connection, EU261/UK261 compensation can be due: the ECJ in Folkerts measures the delay at the final destination.",
    short:
      "On a single booking, what counts is how late you reached your final destination: a missed connection that puts you 3+ hours behind can still owe you compensation.",
    lead:
      `Missed a connection and landed late? Whether you're owed turns on two things: were the flights on one booking, and how late did you reach your final destination. If they were booked together and you arrived 3+ hours behind, you can be owed ${RANGE_UK} (UK261) or ${RANGE_EU} (EU261), even if the delay only happened on one leg. (General information, not legal advice.)`,
    showAmounts: true,
    sections: [
      {
        h2: "What the court actually measures",
        paras: [
          `In Folkerts v Air France (C-11/11), the Court held that compensation is owed where a passenger on connecting flights reaches the final destination with a delay of 3 hours or more, even if the first flight was delayed by less than that, and the real loss came from missing the connection. The clock that matters is arrival at your final destination, not the gate you missed.`,
          `This builds on Sturgeon v Condor (Joined Cases C-402/07 & C-432/07), which established that a 3+ hour arrival delay is treated like a cancellation for the purpose of compensation.`,
          RETAINED_NOTE,
        ],
      },
      {
        h2: "The single-booking line, and the cause",
        paras: [
          `This works when the connecting flights are on a single reservation. If you booked two separate tickets and the first ran late, the airline on the second leg generally has no duty to protect the connection: a key practical distinction.`,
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
      "If you were bumped from an overbooked flight against your will, EU261/UK261 compensation is due under Article 4, and the ECJ in Finnair v Lassooy held extraordinary circumstances don't excuse denied boarding.",
    short:
      "Being bumped from an overbooked flight against your will is covered head-on by Article 4, and the extraordinary-circumstances defence doesn't apply to it.",
    lead:
      `If you were turned away from a flight you'd checked in for because it was overbooked, denied boarding is covered directly by Regulation 261/2004. Involuntary denied boarding owes you the same fixed amounts, ${RANGE_UK} (UK261) or ${RANGE_EU} (EU261), plus a refund or re-routing and care. And unlike a delay or cancellation, the airline can't hide behind "extraordinary circumstances". (General information, not legal advice.)`,
    showAmounts: true,
    sections: [
      {
        h2: "Denied boarding is covered head-on",
        paras: [
          `Article 4 of Regulation 261/2004 deals with denied boarding directly: if an airline bumps you against your will, Article 7 fixes the compensation (the same distance-based amounts as a cancellation) on top of your right to a refund or re-routing and to care.`,
          `Airlines must first ask for volunteers to give up seats in exchange for agreed benefits. If you volunteer and accept what's offered, that's a deal, not denied boarding. The fixed compensation is for being bumped involuntarily.`,
        ],
      },
      {
        h2: "No 'extraordinary circumstances' escape",
        paras: [
          `Here's the key difference from a delay or cancellation. In Finnair v Lassooy (C-22/11), the Court held that an airline cannot rely on extraordinary circumstances to refuse compensation for denied boarding, even where it reshuffled passengers after an earlier disruption. So the weather/strike defence that can defeat a delay claim does not defeat a denied-boarding claim.`,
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
      { q: "Can the airline refuse because of extraordinary circumstances?", a: "No. The European Court held in Finnair v Lassooy (C-22/11) that extraordinary circumstances do not excuse denied-boarding compensation, unlike with a delay or cancellation." },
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
      "Baggage isn't covered by EU261/UK261. It's governed by the Montreal Convention, which makes the airline liable for delayed, damaged or lost bags up to a limit set in Special Drawing Rights.",
    short:
      "Baggage is a different legal regime from flight-delay compensation: the Montreal Convention, not EU261/UK261, governs delayed, damaged or lost bags.",
    lead:
      `This one trips people up: delayed, damaged or lost baggage is not an EU261/UK261 matter. Those rules are about the flight being late or cancelled. Baggage is governed by a separate treaty, the Montreal Convention 1999, which makes the airline liable for your bag up to a set limit: a different claim, with a different basis and different amounts. (General information, not legal advice.)`,
    showAmounts: false,
    sections: [
      {
        h2: "A different regime: the Montreal Convention",
        paras: [
          `Under the Montreal Convention 1999, the airline is liable for destruction, loss, damage or delay of checked baggage (Articles 17 and 19). Liability for delay can be avoided only if the airline proves it took all reasonable measures. Compensation is for your actual proven loss (the cost of what was damaged or what you had to buy because your bag was late) up to a cap.`,
          `That cap is expressed in Special Drawing Rights (SDR), an IMF unit, and is revised periodically. The current baggage limit is in the region of 1,288 SDR per passenger (check the figure in force when you claim, as it is reviewed every few years). This is not the fixed EU261/UK261 cash amount. It's a reimbursement of your proven loss up to the cap.`,
        ],
      },
      {
        h2: "How to claim for a bag",
        paras: [
          `Report it before you leave the airport and get a Property Irregularity Report (PIR). There are tight deadlines under the Convention: for damaged baggage you generally have 7 days from receipt to complain in writing, and for delayed baggage 21 days from the day it was put at your disposal. Keep receipts for essentials you had to buy. That's what a delay claim reimburses.`,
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
      { q: "How much can I claim for a delayed or lost bag?", a: "Your actual proven loss (damaged items, or essentials you had to buy while the bag was missing) up to a cap set in Special Drawing Rights under the Montreal Convention (in the region of 1,288 SDR per passenger; confirm the figure in force when you claim). Keep your receipts." },
      { q: "What should I do first if my bag is delayed or lost?", a: "Report it at the airport before you leave and get a Property Irregularity Report (PIR). Then claim in writing within the Convention deadlines: generally 7 days for damaged baggage and 21 days for delayed baggage." },
    ],
  },

  {
    slug: "extraordinary-circumstances",
    updated: "2026-12-26",
    nav: "Extraordinary circumstances",
    verdict: "depends",
    title: "Extraordinary circumstances: what counts and what doesn't",
    h1: "Extraordinary circumstances: what counts and what doesn't",
    metaDescription:
      "Airlines often refuse EU261/UK261 claims citing 'extraordinary circumstances'. Which causes the courts accept, like bad weather, and which they reject.",
    short:
      "It's the only defence that gets an airline out of the fixed payment, and it covers fewer causes than most rejection letters would have you believe.",
    lead:
      `When an airline turns down a delay or cancellation claim, the reason given is nearly always "extraordinary circumstances". In law the phrase means something quite narrow: an event that isn't part of running an airline and that the airline couldn't control. Even then, the airline has to show it took all reasonable measures. Plenty of what ends up labelled "extraordinary" in rejection letters has been ruled not to be, including technical faults, crew shortages and strikes by the airline's own staff. (General information, not legal advice.)`,
    showAmounts: true,
    sections: [
      {
        h2: "The test the courts apply",
        paras: [
          `Article 5(3) of Regulation 261/2004 lets an airline off the fixed compensation if the cancellation was caused by extraordinary circumstances that couldn't have been avoided even if all reasonable measures had been taken. The European Court applies the same defence to delays of 3 hours or more.`,
          `In TAP Portugal (C-74/19) the Court split this into two parts. The event must, by its nature or origin, not be inherent in the airline's normal activity, and it must be outside the airline's actual control. Both have to be true. On top of that, the airline must show it did what it reasonably could to avoid the delay or keep it short, for example by putting you on another flight.`,
          `It's the airline that has to prove all this. An email that says "operational reasons" or "extraordinary circumstances" proves nothing by itself. If you push back, the airline has to show what happened and why it couldn't have been avoided.`,
          RETAINED_NOTE,
        ],
      },
      {
        h2: "Usually accepted as extraordinary",
        paras: [
          `Weather severe enough to make flying unsafe, air-traffic-control restrictions and ATC strikes, airport closures, security alerts, political unrest, a bird strike (Pešková, C-315/15), debris on the runway damaging the aircraft (Germanwings, C-501/17), and a disruptive passenger forcing a diversion (TAP Portugal, C-74/19). The airline still has to show it took reasonable measures, and if the delay ran on longer than the event explains, part of it may be down to the airline.`,
        ],
      },
      {
        h2: "Usually not extraordinary",
        paras: [
          `Technical faults found during maintenance or that crop up unexpectedly (Wallentin-Hermann, C-549/07; van der Lans, C-257/14), strikes by the airline's own pilots or cabin crew (Krüsemann, C-195/17; Airhelp v SAS, C-28/20), crew shortages and crew sickness, even the sudden death of a co-pilot (TAP Portugal, C-156/22), overbooking, and knock-on delays from an earlier flight that was late for an ordinary reason.`,
        ],
      },
      {
        h2: "How long you have to claim",
        paras: [
          `The time limit comes from national law, not from the regulation itself (Moré v KLM, C-139/11). In England, Wales and Northern Ireland it's 6 years, which the Court of Appeal confirmed in Dawson v Thomson Airways (2014). In Scotland it's 5 years. For a claim brought in an EU country, that country's own limit applies, and those vary.`,
        ],
      },
    ],
    citations: [
      { ref: "Regulation (EC) 261/2004, Article 5(3) and recital 14", note: "the extraordinary-circumstances defence and the examples the regulation gives." },
      { ref: "Transportes Aéreos Portugueses, C-74/19", note: "the two-part test (not inherent in normal activity, outside the airline's control) and the duty to take reasonable measures." },
      { ref: "Wallentin-Hermann v Alitalia, C-549/07", note: "technical problems are generally not extraordinary." },
      { ref: "TAP Portugal, Joined Cases C-156/22 to C-158/22", note: "the sudden death of a co-pilot is not extraordinary." },
      { ref: "Moré v KLM, C-139/11", note: "the time limit for claims is set by national law." },
      { ref: "Dawson v Thomson Airways [2014] EWCA Civ 845", note: "6-year limit for claims in England and Wales." },
    ],
    retainedNote: true,
    crossLinks: ["technical-fault", "weather", "crew-shortage", "knock-on-delay"],
    faqs: [
      { q: "What counts as extraordinary circumstances for a flight delay?", a: "Events that aren't part of normal airline operations and that the airline can't control: severe weather, air-traffic-control restrictions and strikes, airport closures, security risks, bird strikes, runway debris and disruptive passengers. The airline must also show it took all reasonable measures to limit the delay." },
      { q: "Is a technical fault an extraordinary circumstance?", a: "Usually not. The European Court held in Wallentin-Hermann (C-549/07) and van der Lans (C-257/14) that technical problems, including unexpected component failures, are part of running an airline. A hidden manufacturing defect the manufacturer has announced, or damage from outside like a bird strike, can be different." },
      { q: "The airline said 'extraordinary circumstances'. Should I give up?", a: "Not yet. Ask them to put the specific cause in writing. It's for the airline to prove it, and a lot of rejections lean on causes the courts have already thrown out, such as crew shortages or technical faults. If you still think they've got it wrong, take it to the airline's ADR scheme or the CAA." },
      { q: "How long do I have to claim flight delay compensation?", a: "In England, Wales and Northern Ireland, 6 years from the flight. In Scotland, 5 years. For claims in EU countries the national limit applies, which varies by country." },
    ],
  },

  {
    slug: "crew-shortage",
    updated: "2026-12-26",
    nav: "Crew shortage or sickness",
    verdict: "usually-yes",
    title: "Crew shortage or sickness: are you owed compensation?",
    h1: "Crew shortage or sickness: are you owed compensation?",
    metaDescription:
      "A crew shortage, a sick pilot or crew out of duty hours is usually not an extraordinary circumstance under EU261/UK261, so a 3+ hour delay can still pay out.",
    short:
      "Having enough crew is the airline's job, so a shortage or a sick pilot usually still means compensation is due.",
    lead:
      `Airlines give "no crew available" as the reason for a cancellation all the time, and it rarely stands up. Rostering enough pilots and cabin crew, with standby cover for when someone falls ill, is part of running an airline. If a crew problem delayed you by 3 hours or more or got your flight cancelled at short notice, you may be owed ${RANGE_UK} (UK261) or ${RANGE_EU} (EU261). (General information, not legal advice.)`,
    showAmounts: true,
    sections: [
      {
        h2: "Why crew problems are the airline's responsibility",
        paras: [
          `In TAP Portugal (Joined Cases C-156/22 to C-158/22, May 2023) a co-pilot was found dead in his hotel on the morning of the flight. The Court held that even this was not an extraordinary circumstance. Crew can become unavailable without warning, through illness or even death, and airlines are expected to plan for that and have replacements they can call on.`,
          `The same reasoning applies to the more everyday problems. Too few staff on the roster, a crew member off sick, or a crew who would go over their legal flying or duty hours if they took your flight: all of that comes down to planning and staffing, which the airline controls.`,
          RETAINED_NOTE,
        ],
      },
      {
        h2: "When the crew reason might not hold",
        paras: [
          `It's a different story if the crew ran out of hours because of something genuinely extraordinary earlier in the day, such as a long air-traffic-control hold or a weather diversion. The airline may then argue the root cause was extraordinary. So ask what made the crew unavailable, and if all you get back is "crew issue", ask again.`,
          `A strike by the airline's own crew isn't extraordinary either. The airline staff strike page covers that.`,
        ],
      },
    ],
    citations: [
      { ref: "TAP Portugal, Joined Cases C-156/22 to C-158/22", note: "the sudden death of a crew member shortly before departure is not an extraordinary circumstance." },
      { ref: "Regulation (EC) 261/2004, Article 5(3) & Article 7", note: "the defence that normally fails here, and the fixed amounts that then apply." },
    ],
    retainedNote: true,
    crossLinks: ["airline-strike", "extraordinary-circumstances", "knock-on-delay"],
    faqs: [
      { q: "Do I get compensation if my flight was cancelled because of crew shortages?", a: "Usually yes. Keeping enough crew, standby cover included, is part of the airline's normal operations. If the cancellation came at short notice or you arrived 3+ hours late, the fixed amount is normally owed." },
      { q: "What if a pilot was ill?", a: "Crew illness is usually not an extraordinary circumstance. In TAP Portugal (C-156/22) even the sudden death of a co-pilot didn't get the airline off, because it's expected to have replacement crew on hand." },
      { q: "The crew went over their legal hours. Is that extraordinary?", a: "Not by itself. What matters is why they ran out of hours. If an ordinary delay earlier on ate into their duty time, the airline usually still owes compensation. If a genuinely extraordinary event that day caused it, the airline may have a defence." },
    ],
  },

  {
    slug: "bird-strike",
    updated: "2026-12-26",
    nav: "Bird strike",
    verdict: "usually-not",
    title: "Bird strike delay: are you owed compensation?",
    h1: "Bird strike delays: are you owed compensation?",
    metaDescription:
      "A bird strike is an extraordinary circumstance under EU261/UK261 (Pešková, C-315/15). Compensation usually isn't owed, though other causes of delay can count.",
    short:
      "A bird hitting the aircraft is outside the airline's control, so compensation is usually not due. If the delay dragged on for other reasons, that part can still count.",
    lead:
      `If your flight was held up because the aircraft hit a bird, you're usually not owed cash compensation. The European Court ruled in Pešková (C-315/15) that a bird strike is an extraordinary circumstance: it isn't part of the airline's normal activity and the airline has no control over it. You still keep your right to care while you wait, and to a refund or re-routing if the flight is cancelled. (General information, not legal advice.)`,
    showAmounts: false,
    sections: [
      {
        h2: "What the Court decided",
        paras: [
          `In Pešková and Peška v Travel Service (C-315/15, May 2017) the passengers were delayed by more than 5 hours. The Court found the bird strike was an extraordinary circumstance, because hitting a bird isn't part of how an airline normally operates and nobody can control it.`,
          RETAINED_NOTE,
        ],
      },
      {
        h2: "When part of the delay may still count",
        paras: [
          `The same case also dealt with mixed causes, which is where a claim can survive. If the total delay came partly from the bird strike and partly from something ordinary, like a technical fault fixed earlier the same day, the time caused by the bird strike is taken out and the rest is looked at on its own. If what's left still comes to 3 hours or more, compensation can be owed.`,
          `That makes the timeline worth checking. Ask the airline when the strike happened and how long the inspection took. Then ask whether anything else held the flight up.`,
        ],
      },
    ],
    citations: [
      { ref: "Pešková and Peška v Travel Service, C-315/15", note: "a bird strike is an extraordinary circumstance; delay from other, ordinary causes is assessed separately." },
      { ref: "Regulation (EC) 261/2004, Article 5(3)", note: "the extraordinary-circumstances defence." },
    ],
    retainedNote: true,
    crossLinks: ["technical-fault", "runway-debris", "extraordinary-circumstances"],
    faqs: [
      { q: "Is a bird strike an extraordinary circumstance?", a: "Yes. The European Court ruled in Pešková (C-315/15) that a collision between an aircraft and a bird is an extraordinary circumstance, so the fixed compensation is usually not owed for the delay it causes." },
      { q: "Can I still claim if my flight was delayed by a bird strike?", a: "Sometimes. Any part of the delay that came from something else, such as an earlier technical fault, is assessed separately. If that part alone reaches 3 hours, you can still be owed compensation." },
      { q: "What am I still entitled to after a bird strike delay?", a: "Care while you wait (meals, refreshments, a hotel for an overnight delay) and a refund or re-routing if the flight is cancelled. Those rights don't depend on the cause." },
    ],
  },

  {
    slug: "runway-debris",
    updated: "2026-12-26",
    nav: "Runway debris or tyre damage",
    verdict: "usually-not",
    title: "Tyre damage from runway debris: are you owed compensation?",
    h1: "Runway debris and tyre damage: are you owed compensation?",
    metaDescription:
      "Runway debris damaging a tyre is an extraordinary circumstance under EU261/UK261 (Germanwings, C-501/17), if the airline fixed it as fast as it could.",
    short:
      "Debris on the runway is outside the airline's control, so compensation is usually not due. A slow repair can change that.",
    lead:
      `If something lying on the runway, say a screw or a bit of metal, damaged your aircraft and caused the delay, the European Court treats that as an extraordinary circumstance. In Germanwings (C-501/17) a screw punctured a tyre, and the Court held the airline didn't have to pay the fixed compensation for it. What the airline does have to show is that it used every means available to limit the delay. (General information, not legal advice.)`,
    showAmounts: false,
    sections: [
      {
        h2: "What the Court decided",
        paras: [
          `In Germanwings v Pauels (C-501/17, April 2019) a tyre was damaged by a screw on the runway and the flight arrived over 3 hours late. The Court held this was an extraordinary circumstance. Foreign objects on the runway aren't part of the airline's normal activity and it can't control them. The runway itself is the airport's responsibility.`,
          RETAINED_NOTE,
        ],
      },
      {
        h2: "Where your claim can still succeed",
        paras: [
          `The Court attached a condition. The airline has to show it did what it reasonably could to limit the delay, for example by having replacement tyres and people to fit them, or by moving you onto another aircraft if one was available. If the repair took far longer than it should have, the extra delay can still count.`,
          `A part that simply wears out or fails is another matter. That's a technical fault, and technical faults are usually not extraordinary.`,
        ],
      },
    ],
    citations: [
      { ref: "Germanwings v Pauels, C-501/17", note: "tyre damage from a screw on the runway is an extraordinary circumstance, if the airline used all means available to limit the delay." },
      { ref: "Regulation (EC) 261/2004, Article 5(3)", note: "the extraordinary-circumstances defence." },
    ],
    retainedNote: true,
    crossLinks: ["technical-fault", "bird-strike", "extraordinary-circumstances"],
    faqs: [
      { q: "Is a burst tyre an extraordinary circumstance?", a: "That depends on what caused it. If debris on the runway did the damage, yes (Germanwings, C-501/17). If the tyre just wore out or failed, it counts as a technical fault, and those are usually not extraordinary." },
      { q: "Can I still claim if runway debris delayed my flight?", a: "Possibly, if the airline didn't do what it reasonably could to limit the delay. A slow repair, missing spare parts or no effort to find another aircraft can mean part of the delay is on the airline." },
    ],
  },

  {
    slug: "disruptive-passenger",
    updated: "2026-12-26",
    nav: "Disruptive passenger",
    verdict: "usually-not",
    title: "Disruptive passenger diversion: are you owed compensation?",
    h1: "Diverted for a disruptive passenger: are you owed compensation?",
    metaDescription:
      "A diversion for an unruly passenger is usually an extraordinary circumstance under EU261/UK261 (TAP Portugal, C-74/19), unless the airline was partly to blame.",
    short:
      "A passenger whose behaviour forces a diversion is usually outside the airline's control. Not so if the crew could have seen it coming and did nothing.",
    lead:
      `If your flight was diverted so the crew could offload a passenger who was behaving dangerously, you're usually not owed compensation. The European Court held in TAP Portugal (C-74/19) that this can be an extraordinary circumstance. Two things are still worth checking. Did the airline help cause the problem? And did it get you re-routed as quickly as it could? (General information, not legal advice.)`,
    showAmounts: false,
    sections: [
      {
        h2: "What the Court decided",
        paras: [
          `In TAP Portugal (C-74/19, June 2020) an earlier flight using the same aircraft was diverted because of a passenger's behaviour, and the delay carried on to the claimant's flight. The Court held that unruly behaviour serious enough to justify a diversion can be extraordinary. That falls away if the airline contributed to it, for example by boarding someone who was already showing warning signs, or by not acting on behaviour the crew could see.`,
          RETAINED_NOTE,
        ],
      },
      {
        h2: "The re-routing duty",
        paras: [
          `The same judgment says the airline must offer re-routing that gets you to your destination as soon as possible, and that can mean a seat with another airline. If all it offered was a much later flight of its own when quicker options existed, it may not have taken "all reasonable measures". The extra delay can then be put down to the airline.`,
        ],
      },
    ],
    citations: [
      { ref: "Transportes Aéreos Portugueses, C-74/19", note: "a diversion caused by a disruptive passenger can be extraordinary, unless the airline contributed; the airline must re-route reasonably." },
      { ref: "Regulation (EC) 261/2004, Article 5(3) & Article 8", note: "the defence, and your right to re-routing." },
    ],
    retainedNote: true,
    crossLinks: ["knock-on-delay", "extraordinary-circumstances", "missed-connection"],
    faqs: [
      { q: "Is a disruptive passenger an extraordinary circumstance?", a: "Usually, if the behaviour justified the captain diverting to offload them (TAP Portugal, C-74/19). Not if the airline contributed, say by letting an obviously drunk or aggressive passenger board." },
      { q: "What about a medical emergency on board?", a: "The European Court hasn't ruled on medical diversions specifically. Airlines generally treat them as outside their control, and the reasoning in the disruptive-passenger case points the same way. Your care and re-routing rights apply either way." },
    ],
  },

  {
    slug: "knock-on-delay",
    updated: "2026-12-26",
    nav: "Knock-on delay (late incoming aircraft)",
    verdict: "usually-yes",
    title: "Knock-on delay from an earlier flight: can you claim?",
    h1: "Knock-on delays: are you owed compensation when the incoming plane was late?",
    metaDescription:
      "Late because the incoming plane was late? EU261/UK261 compensation turns on why that earlier flight was delayed. If the cause was ordinary, you can still claim.",
    short:
      "A late incoming aircraft doesn't explain anything by itself. The question is why the earlier flight was late.",
    lead:
      `Airlines often put a delay down to "the late arrival of the aircraft from its previous flight". That tells you what happened, but it doesn't get the airline out of paying. The same aircraft usually flies several legs a day, so a hold-up in the morning can still be there in the evening. Whether you're owed compensation depends on what caused that first delay. If it was something ordinary, like a technical fault, a slow turnaround or a crew problem, you can still be owed ${RANGE_UK} (UK261) or ${RANGE_EU} (EU261) for a 3+ hour arrival delay. (General information, not legal advice.)`,
    showAmounts: true,
    sections: [
      {
        h2: "Why the original cause decides it",
        paras: [
          `In TAP Portugal (C-74/19) the Court accepted that an airline can rely on an extraordinary circumstance that hit an earlier flight operated by the same aircraft, as long as there's a direct link between that event and your delay. It works the other way round too, under the ordinary rules. If the earlier flight was late for a reason the airline was responsible for, there's no extraordinary circumstance to carry forward, and your delay is treated like any other.`,
          RETAINED_NOTE,
        ],
      },
      {
        h2: "What to ask the airline",
        paras: [
          `Ask what actually delayed the earlier flight. "Late inbound aircraft" isn't an answer to that. If it was weather or an air-traffic-control restriction, the airline may have a defence, although it still has to show it couldn't reasonably have cut the knock-on short, for instance by bringing in a spare aircraft. If it was a technical problem, or anything to do with crew or ground handling, the defence usually fails.`,
        ],
      },
    ],
    citations: [
      { ref: "Transportes Aéreos Portugueses, C-74/19", note: "an extraordinary circumstance on an earlier flight by the same aircraft can be relied on, if directly linked to the later delay." },
      { ref: "Regulation (EC) 261/2004, Article 5(3) & Article 7", note: "the defence and the fixed amounts." },
    ],
    retainedNote: true,
    crossLinks: ["technical-fault", "crew-shortage", "extraordinary-circumstances"],
    faqs: [
      { q: "My flight was late because the incoming plane was late. Am I owed compensation?", a: "That depends on why the incoming flight was late. If the cause was ordinary (technical, crew, turnaround), yes, for a 3+ hour arrival delay. If it was genuinely extraordinary, like a storm or an ATC restriction, the airline may not have to pay." },
      { q: "Can the airline just say 'late arrival of the inbound aircraft'?", a: "It can say it, but that only describes the delay. Ask for the root cause in writing. If the airline wants to rely on an extraordinary circumstance, it has to prove one." },
    ],
  },
  {
    slug: "codeshare",
    updated: "2026-12-26",
    nav: "Codeshare flight",
    verdict: "depends",
    title: "Codeshare flight delayed: which airline do you claim from?",
    h1: "Codeshare flights: which airline owes you compensation?",
    metaDescription:
      "On a codeshare flight you claim EU261/UK261 compensation from the airline that actually operated it, not the one you booked with. Here's how to work out which one that is.",
    short:
      "You claim from the airline that operated the flight, not the one whose flight number is on your booking.",
    lead:
      `If you booked with one airline and flew on another's plane, you were on a codeshare, and that changes who your claim goes to. Regulation 261/2004 puts the duty to pay on the operating air carrier, meaning the airline that actually ran the flight. The operator also decides whether you're covered at all on flights into the UK or EU. (General information, not legal advice.)`,
    showAmounts: true,
    sections: [
      {
        h2: "Claim from the operating airline",
        paras: [
          `Article 3(5) puts the duties of the regulation on the operating air carrier, and Article 2(b) defines it as the airline that performs, or intends to perform, the flight. Your booking will usually say "operated by" followed by the name. That's the airline to write to, even if you paid the other one.`,
          `If you're not sure, check your boarding pass or the flight status on the day. The flight number on your booking may belong to the marketing airline, but the boarding pass and departure boards normally show the operator.`,
        ],
      },
      {
        h2: "Wet leases: when the plane and crew belong to someone else",
        paras: [
          `Airlines sometimes hire a whole aircraft, crew included, from another company. This is called a wet lease, and it's how you can end up boarding a plane in someone else's colours. In Wirth v Thomson Airways (C-532/17, July 2018) the Court held that the operating carrier is the airline that decided to run the flight and sold it to the public, not the company that leased out the aircraft. In practice you claim from the airline that arranged and sold the flight, usually the one you booked with, whatever name is painted on the plane.`,
          RETAINED_NOTE,
        ],
      },
      {
        h2: "Why the operator also decides whether you're covered",
        paras: [
          `If the flight left from the UK or the EU, it's covered whoever operated it. Coming in from outside, it depends on the operator. A New York to Madrid flight sold by British Airways but operated by Iberia is covered by EU261, because Iberia is an EU airline. The same route operated by American Airlines isn't covered by EU261 or UK261, even if you booked it on a BA flight number.`,
        ],
      },
    ],
    citations: [
      { ref: "Regulation (EC) 261/2004, Articles 2(b) and 3(5)", note: "the operating air carrier is responsible, including when it operates on another airline's behalf." },
      { ref: "Wirth and Others v Thomson Airways, C-532/17", note: "the operating carrier is the airline that decides to perform the flight; a wet-lease lessor isn't." },
    ],
    retainedNote: true,
    crossLinks: ["missed-connection", "extraordinary-circumstances", "knock-on-delay"],
    faqs: [
      { q: "Who do I claim from on a codeshare flight?", a: "The operating airline, the one shown as \"operated by\" on your booking or boarding pass. The airline whose flight number you booked isn't responsible for EU261 or UK261 compensation if it didn't operate the flight." },
      { q: "Does a codeshare change how much I'm owed?", a: "No. The amount depends on the flight distance and how late you arrived, not on which airline sold the ticket." },
      { q: "The plane had a different airline's name on it. Who do I claim from?", a: "If your airline hired the aircraft and crew (a wet lease), you still claim from your airline. The European Court held in Wirth v Thomson Airways (C-532/17) that the operating carrier is the one that decided to run the flight and sold it, not the company that leased out the plane." },
    ],
  },
];

export function allReasonSlugs() {
  return REASONS.map((r) => r.slug);
}

export function findReason(slug) {
  return REASONS.find((r) => r.slug === slug) || null;
}
