// Package-holiday pages for the two UK tour operators whose airline pages pick up "holiday
// compensation" searches (GSC dec 2026: "tui compensation claim", "tui holiday compensation").
// Rules: Package Travel and Linked Travel Arrangements Regulations 2018 (UK). Flight part: UK261/EU261.
import { RULES } from "./rules.js";

export const HOLIDAY_BRANDS = {
  tui: { brand: "TUI", operator: "TUI UK", airline: "TUI Airways", site: "https://www.tui.co.uk" },
  jet2: { brand: "Jet2", operator: "Jet2holidays", airline: "Jet2", site: "https://www.jet2holidays.com" },
};

// airline slug -> holiday page slug
export const HOLIDAY_PAGES = { tui: "tui-holiday-compensation", jet2: "jet2-holiday-compensation" };

export const PTR_SOURCE = "https://www.legislation.gov.uk/uksi/2018/634/contents";

export function buildHolidayPage(slug) {
  const b = HOLIDAY_BRANDS[slug];
  const uk = RULES.UK261;
  const range = `${uk.symbol}${uk.bands.short}–${uk.symbol}${uk.bands.long}`;
  const title = `${b.brand} holiday compensation: flight delays, hotels and cancellations`;
  const description = `Booked a ${b.operator} package? A delayed or cancelled flight can still pay ${range} under UK261, and the Package Travel Regulations cover the hotel and transfers. What to claim and how.`;
  const h1 = `${b.brand} holiday compensation`;
  const lead = `If you booked flights and a hotel together with ${b.operator}, you have two separate sets of rights. The flight falls under UK261 (or EU261 on a flight from the EU), which pays a fixed ${range} for a delay of 3 hours or more or a late cancellation. Everything else in the package, from the hotel to transfers, falls under the Package Travel and Linked Travel Arrangements Regulations 2018, which make ${b.operator} responsible for the whole holiday.`;

  const sections = [
    {
      h: "Your flight was delayed or cancelled",
      p: `Being on a package changes nothing about flight compensation. If your ${b.airline} flight arrived 3 hours or more late, or was cancelled with less than 14 days' notice, and the cause was within the airline's control, the fixed UK261 or EU261 amount is due on top of anything you claim for the holiday itself. The amount is per passenger.`,
    },
    {
      h: "The hotel or other services were not as booked",
      p: `Under the Package Travel Regulations the organiser, here ${b.operator}, is responsible for every service in the package, even when a hotel or transfer company provides it. If something was not as described or not provided, you can ask for a price reduction for the period it fell short, and compensation for any damage it caused. Report the problem to the ${b.brand} rep or app during the holiday so they have a chance to fix it: not reporting it can reduce what you get. Compensation is not due when the problem was your own fault, caused by an unconnected third party, or due to unavoidable and extraordinary circumstances.`,
    },
    {
      h: `${b.operator} cancelled or changed your holiday`,
      p: `If the organiser cancels the package, you are owed a full refund within 14 days, and compensation as well unless it cancelled because too few people booked (within the notice period in your contract) or because of unavoidable and extraordinary circumstances. If it makes a significant change before departure, such as a different hotel or a very different flight time, you can accept the change, take an alternative package, or cancel for a full refund.`,
    },
  ];

  const faqs = [
    {
      q: `Can I claim flight compensation on a ${b.brand} package holiday?`,
      a: `Yes. A package does not take away your UK261 or EU261 rights. A delay of 3 hours or more on arrival, or a cancellation with less than 14 days' notice, pays ${range} per passenger under UK261 unless the cause was an extraordinary circumstance such as severe weather or an air traffic control strike.`,
    },
    {
      q: `How do I complain to ${b.operator} about my holiday?`,
      a: `Raise it with the ${b.brand} rep or app while you are away, then write to ${b.operator} customer relations after you get home, ideally within 28 days. Keep photos, receipts and the names of staff you spoke to. Flight compensation is a separate claim to the airline under UK261.`,
    },
    {
      q: `What if ${b.operator} rejects my holiday complaint?`,
      a: `${b.operator} is an ABTA member, so once you have its final response you can take the dispute to ABTA's dispute resolution service. For the flight part, a rejected UK261 claim goes to the airline's ADR scheme or the CAA. Small claims court is the backstop for both.`,
    },
    {
      q: "Is a price reduction the same as flight compensation?",
      a: `No. Flight compensation is a fixed amount set by distance. A price reduction under the Package Travel Regulations depends on how much of the holiday fell short and for how long, so there is no fixed figure.`,
    },
  ];

  return { ...b, title, description, h1, lead, sections, faqs };
}
