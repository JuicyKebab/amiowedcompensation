import Link from "next/link";

// News posts, newest first. Each post is dated and sourced; body is JSX so it can link into the site.
// Rules: real figures only (from data/ files or a cited source), no em dashes, General information not legal advice.
const A = ({ href, children }) => <Link href={href} className="text-sky-700 underline">{children}</Link>;
const P = ({ children }) => <p className="mt-4 text-pretty text-slate-700">{children}</p>;
const H = ({ children }) => <h2 className="mt-8 text-2xl font-semibold text-slate-900">{children}</h2>;

export const POSTS = [
  {
    slug: "easyjet-portugal-cabin-crew-strike-new-year",
    date: "2026-12-26",
    title: "easyJet cabin crew in Portugal plan a five-day New Year strike",
    description:
      "Cabin crew at easyJet's Lisbon, Porto and Faro bases plan to strike from 30 December to 3 January. What it could mean for compensation.",
    Body: () => (
      <>
        <P>
          Cabin crew at easyJet&rsquo;s Portuguese bases plan to stop work for five days, from 30 December 2026 to 3
          January 2027, according to the crew union SNPVAC. The action covers the Lisbon, Porto and Faro bases, so
          flights to and from the UK and other European cities could be cancelled over the New Year weekend.
        </P>
        <P>
          Reports say the union called the strike after members rejected easyJet&rsquo;s latest offer in a dispute over
          pay and rosters. An earlier strike planned for 19 to 23 December was called off. Portuguese authorities are
          reported to have set minimum flight services for the strike days, so some flights should still operate. Neither
          side had announced a deal when we checked, and a last-minute agreement could still lift the strike.
        </P>
        <P>
          Strikes at easyJet&rsquo;s Portuguese bases earlier this year led to hundreds of cancellations, according to
          the union. Expect the airline to cancel many flights in advance rather than at the airport.
        </P>
        <H>Are you owed compensation?</H>
        <P>
          Possibly. This is a strike by the airline&rsquo;s own staff. Courts have held that strikes by an
          airline&rsquo;s own employees are usually not{" "}
          <A href="/flight-delay-compensation/extraordinary-circumstances/">extraordinary circumstances</A> (CJEU
          C-195/17 Krusemann and C-28/20 SAS). If your flight is cancelled with less than 14 days&rsquo; notice, or you
          arrive 3 hours or more late, you may be owed £220, £350 or £520 under <A href="/uk261/">UK261</A>, or
          &euro;250, &euro;400 or &euro;600 under <A href="/eu261/">EU261</A>, depending on distance.
        </P>
        <P>
          Two caveats. Airlines sometimes argue that flights cancelled to meet a legal minimum service are outside their
          control, and passengers rebooked early may not qualify. Whatever the cause, easyJet must offer a refund or
          re-routing, plus meals and a hotel if you are stranded.
        </P>
        <H>What to do now</H>
        <P>
          Keep your booking confirmation, boarding passes and every receipt. Check your flight status and your email
          before you leave for the airport. If your flight is cancelled, choose between a refund and re-routing, then
          claim compensation from easyJet first, which is free. The{" "}
          <A href="/#calculator">calculator</A> shows what a flight may be worth, and our{" "}
          <A href="/claim-letter/">claim letter</A> page has a template.
        </P>
        <P>
          Claim agencies will take a success fee, usually 25% to 35% including VAT. You can claim directly from the
          airline without paying one.
        </P>
      </>
    ),
  },
  {
    slug: "most-delayed-routes-into-the-uk-2026",
    date: "2026-12-26",
    title: "Tiree, Barra and Bahrain: the most disrupted routes into the UK in 2026",
    description:
      "Out of 476 routes into UK airports, the worst for cancellations and 3-hour delays between January and October 2026, from CAA data.",
    Body: () => (
      <>
        <P>
          We ranked every route into a UK airport with at least 500 scheduled arrivals between January and October 2026,
          476 in all, by the share of flights that were cancelled or landed 3 hours or more late. The data is the UK Civil
          Aviation Authority&rsquo;s monthly punctuality files.
        </P>
        <P>
          The two worst routes are both Scottish island hops into Glasgow. On Tiree to Glasgow, 12.31% of planned
          arrivals were cancelled. Barra to Glasgow, where the plane lands on the beach, came second at 11.53%. Neither
          route had a single flight arrive 3 hours late: when they go wrong, they get cancelled.
        </P>
        <P>
          Bahrain to Heathrow was third at 10.48%, mostly cancellations, followed by Catania to Gatwick at 10.10%, where
          2.20% of flights also landed more than 3 hours late. Of the busier routes, New York Newark to Heathrow stands
          out: 6.55% of its 2,573 arrivals were cancelled or at least 3 hours late.
        </P>
        <H>Does a bad route mean you&rsquo;re owed money?</H>
        <P>
          Not automatically. The CAA doesn&rsquo;t record why a flight was disrupted. Island routes are exposed to
          weather and Gulf routes to airspace closures, and both usually count as{" "}
          <A href="/flight-delay-compensation/extraordinary-circumstances/">extraordinary circumstances</A>. A cancellation
          caused by a technical fault or a crew shortage on the same route usually does pay £220 to £520 under{" "}
          <A href="/uk261/">UK261</A>.
        </P>
        <P>
          The full list, including the routes most often 3 hours late, is on our{" "}
          <A href="/uk-flight-delays-by-route/">UK flight delays by route</A> page.
        </P>
      </>
    ),
  },
  {
    slug: "uk-airport-delays-worse-in-2026",
    date: "2026-12-26",
    title: "13 of 17 UK airports got worse for delays and cancellations in 2026",
    description:
      "CAA data for January to October 2026 shows London City up 63% on the same months of 2025, with Stansted, Bristol and Luton also sharply worse.",
    Body: () => (
      <>
        <P>
          Flying into most big UK airports was less reliable in 2026 than in 2025. Comparing January to October 2026
          with the same ten months of 2025, the share of scheduled arrivals that were cancelled or landed at least 3 hours
          late went up at 13 of the 17 busiest airports.
        </P>
        <P>
          London City had the biggest rise, from 1.79% to 2.92%. Most of that is cancellations: 479 out of 18,502
          arrivals. Stansted went from 0.99% to 1.49%, Bristol from 1.24% to 1.79% and Luton from 1.13% to 1.53%.
          Heathrow rose from 2.07% to 2.48%, which works out at 4,894 flights.
        </P>
        <P>
          Aberdeen is still the worst UK airport overall at 3.18%, but it improved on 2025 (3.71%). Belfast City,
          Newcastle and Leeds Bradford also did better. Liverpool was flat.
        </P>
        <P>
          September was the worst month so far at Heathrow, Gatwick, Manchester, Edinburgh and Stansted.
        </P>
        <H>What it means if you were delayed</H>
        <P>
          A flight that lands 3 hours or more late, or is cancelled with less than 14 days&rsquo; notice, can mean £220,
          £350 or £520 per passenger under UK261, depending on distance. Claiming directly from the airline is free. Each
          airport has its own page with figures by airline, route and month, starting from our{" "}
          <A href="/uk-airport-delays/">UK airport delays</A> overview.
        </P>
      </>
    ),
  },
];

export const findPost = (slug) => POSTS.find((p) => p.slug === slug) ?? null;
