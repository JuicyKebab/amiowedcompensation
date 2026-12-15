// Links to the sister site CarPriceRadar (car rental fees per airport). Plain links with UTM
// tags so clicks show up in its analytics; not an affiliate redirect.
//
// Only airports whose CarPriceRadar page is indexable ("ready" there) are listed. Keys are the
// route names exactly as the CAA data writes them, plus our own UK airport slugs.
const CPR = "https://carpriceradar.com/car-rental/";

const ROUTE_TO_CPR = {
  Alicante: "alicante",
  Barcelona: "barcelona",
  "Dallas/Fort Worth": "dallas-fort-worth",
  Dublin: "dublin",
  Edinburgh: "edinburgh",
  Faro: "faro",
  Gatwick: "london-gatwick",
  Heathrow: "london-heathrow",
  Lisbon: "lisbon",
  "London City": "london-city",
  Malaga: "malaga",
  Manchester: "manchester",
  "New York (JFK)": "new-york-jfk",
  "New York (Newark)": "newark",
  "Palma de Mallorca": "palma-mallorca",
  "Paris (Charles de Gaulle)": "paris-cdg",
  Stansted: "london-stansted",
  "Tenerife South": "tenerife-south",
};

const AIRPORT_TO_CPR = {
  heathrow: "london-heathrow",
  gatwick: "london-gatwick",
  stansted: "london-stansted",
  luton: "london-luton",
  "london-city": "london-city",
  manchester: "manchester",
  edinburgh: "edinburgh",
};

function withUtm(slug, campaign) {
  const q = new URLSearchParams({ utm_source: "amiowed", utm_medium: "crosssite", utm_campaign: campaign });
  return `${CPR}${slug}?${q.toString()}`;
}

// Car rental page for a route's origin airport, or null.
export function routeRentalLink(routeName, fromAirportSlug) {
  const slug = ROUTE_TO_CPR[routeName];
  return slug ? withUtm(slug, `route-${fromAirportSlug}`) : null;
}

// Car rental page for one of our UK airports, or null.
export function airportRentalLink(airportSlug) {
  const slug = AIRPORT_TO_CPR[airportSlug];
  return slug ? withUtm(slug, `airport-${airportSlug}`) : null;
}
