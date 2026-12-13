/**
 * Vakevents voor e-commerce in 2027, voor /e-commerce-events-2027/.
 * Alleen data die op 11 december 2026 op de site van de organisator stonden. Geen prijzen.
 * Bij een nieuwe of gewijzigde datum: hier aanpassen en CHECKED bijwerken.
 */
export const CHECKED = '11 december 2026';

export interface VakEvent {
  name: string;
  organizer: string;
  start: string; // ISO
  end?: string; // ISO, bij meerdaagse events
  city: string;
  venue?: string;
  country: 'NL' | 'BE' | 'DE' | 'ES' | 'GB' | 'SE' | 'CZ' | 'CN';
  what: string;
  /** Bezoekers van de laatste editie, zoals de organisator of een vakbron het opgeeft. Alleen invullen met bron. */
  visitors?: string;
  url: string;
}

export const vakevents: VakEvent[] = [
  {
    name: 'Canton Fair (141e editie)',
    organizer: 'China Foreign Trade Centre',
    start: '2027-04-15',
    end: '2027-05-05',
    city: 'Guangzhou',
    venue: 'China Import and Export Fair Complex',
    country: 'CN',
    what: 'De grote inkoopbeurs van China, in drie fases: 15 t/m 19 april, 23 t/m 27 april en 1 t/m 5 mei. Leden van Club Vanguard gaan er samen naartoe.',
    visitors: 'Ruim 350.000 buitenlandse kopers in het najaar van 2026, volgens de organisator',
    url: '/canton-fair-2027/',
  },
  {
    name: 'Emerce Update AI Agents',
    organizer: 'Emerce',
    start: '2027-02-11',
    city: 'Amsterdam',
    country: 'NL',
    what: 'Eendaags event over AI-agents in marketing en e-commerce.',
    url: 'https://www.emerce.nl/events',
  },
  {
    name: 'EuroCIS',
    organizer: 'Messe Düsseldorf',
    start: '2027-02-16',
    end: '2027-02-18',
    city: 'Düsseldorf',
    venue: 'Messe Düsseldorf',
    country: 'DE',
    what: 'Vakbeurs voor retailtechnologie, van kassa en betalen tot AI, retail media en omnichannel.',
    url: 'https://www.eurocis-tradefair.com/',
  },
  {
    name: 'Savant Retail Congress Amsterdam',
    organizer: 'Savant Events',
    start: '2027-03-03',
    city: 'Amsterdam',
    venue: 'Muziekgebouw',
    country: 'NL',
    what: 'Eendaags congres voor e-commerce- en retailbeslissers uit de Benelux.',
    url: 'https://www.savant-events.com/',
  },
  {
    name: 'D-Congress',
    organizer: 'Svensk Handel',
    start: '2027-03-10',
    end: '2027-03-11',
    city: 'Göteborg',
    venue: 'Swedish Exhibition & Congress Centre',
    country: 'SE',
    what: 'Tweedaags e-commerce-event van de Zweedse handelsorganisatie, met expo.',
    url: 'https://dcongress.com/',
  },
  {
    name: 'Friends of Search',
    organizer: 'DDMA',
    start: '2027-03-11',
    city: 'Amsterdam',
    country: 'NL',
    what: 'Vakcongres over SEO, SEA en zoeken met AI.',
    visitors: 'Ruim 700 bezoekers in 2026',
    url: 'https://friendsofsearch.com/',
  },
  {
    name: 'European Seller Conference',
    organizer: 'European Seller Conference',
    start: '2027-04-07',
    end: '2027-04-10',
    city: 'Praag',
    country: 'CZ',
    what: 'Meerdaagse conferentie voor Amazon-verkopers in Europa.',
    url: 'https://europeansellerconference.com/',
  },
  {
    name: 'E-commerce Berlin Expo',
    organizer: 'E-commerce Berlin Expo',
    start: '2027-02-17',
    end: '2027-02-18',
    city: 'Berlijn',
    venue: 'Messe Berlin',
    country: 'DE',
    what: 'B2B-beurs met standhouders en een conferentie over e-commerce.',
    visitors: 'Ruim 14.000 bezoekers en 300 exposanten in 2026',
    url: 'https://ecommerceberlin.com/',
  },
  {
    name: 'RetailDetail Omnichannel & E-Commerce Congress',
    organizer: 'RetailDetail',
    start: '2027-03-18',
    city: 'België',
    country: 'BE',
    what: 'Congres voor retail- en e-commerceprofessionals in de Benelux. De locatie volgt nog.',
    url: 'https://www.retaildetail.eu/events-2027/',
  },
  {
    name: 'Shopping Awards',
    organizer: 'Stichting Shopping Awards',
    start: '2027-04-01',
    city: 'Noordwijk aan Zee',
    venue: 'Grand Hotel Huis ter Duin',
    country: 'NL',
    what: 'Awardshow met gala voor de beste webwinkels van Nederland.',
    url: 'https://www.shoppingawards.nl/',
  },
  {
    name: 'Webwinkel Vakdagen',
    organizer: 'Webwinkel Vakdagen',
    start: '2027-04-07',
    end: '2027-04-08',
    city: 'Utrecht',
    venue: 'Jaarbeurs',
    country: 'NL',
    what: 'Vakbeurs voor webwinkeliers, met standhouders en een sprekersprogramma.',
    visitors: '12.702 bezoekers en ruim 290 exposanten in 2026',
    url: 'https://www.webwinkelvakdagen.nl/',
  },
  {
    name: 'Emerce AI Live!',
    organizer: 'Emerce',
    start: '2027-04-15',
    city: 'Rotterdam',
    venue: 'World Trade Center',
    country: 'NL',
    what: 'Eendaags congres over toepassingen van AI.',
    url: 'https://www.emerce.nl/events',
  },
  {
    name: 'Shoptalk Europe',
    organizer: 'Shoptalk',
    start: '2027-06-01',
    end: '2027-06-03',
    city: 'Barcelona',
    country: 'ES',
    what: 'Driedaags internationaal congres over retail en e-commerce, met expo.',
    url: 'https://europe.shoptalk.com/',
  },
  {
    name: 'Emerce E-commerce Live!',
    organizer: 'Emerce',
    start: '2027-06-10',
    city: 'Rotterdam',
    venue: 'World Trade Center',
    country: 'NL',
    what: 'Eendaags congres voor e-commerceprofessionals, op dezelfde dag als de Dutch Interactive Awards.',
    visitors: 'Ruim 2.000 bezoekers volgens Emerce',
    url: 'https://www.emerce.nl/events',
  },
  {
    name: 'Emerce Digital Marketing Live!',
    organizer: 'Emerce',
    start: '2027-06-11',
    city: 'Rotterdam',
    venue: 'World Trade Center',
    country: 'NL',
    what: 'Eendaags congres over digitale marketing.',
    visitors: 'Ruim 2.000 bezoekers per jaar volgens Emerce',
    url: 'https://www.emerce.nl/events',
  },
  {
    name: 'K5 Future Retail Conference',
    organizer: 'K5',
    start: '2027-06-22',
    end: '2027-06-23',
    city: 'Berlijn',
    venue: 'Estrel',
    country: 'DE',
    what: 'Tweedaags Duitstalig congres over e-commerce en retail, met expo.',
    visitors: 'Ruim 5.000 bezoekers in 2026',
    url: 'https://www.k5.de/konferenz/',
  },
  {
    name: 'DMEXCO',
    organizer: 'Koelnmesse',
    start: '2027-09-22',
    end: '2027-09-23',
    city: 'Keulen',
    venue: 'Koelnmesse',
    country: 'DE',
    what: 'Vakbeurs met conferentie over digitale marketing en technologie.',
    visitors: '40.000 bezoekers en 700 exposanten in 2026',
    url: 'https://dmexco.com/',
  },
  {
    name: 'eCommerce Expo',
    organizer: 'eCommerce Expo',
    start: '2027-09-22',
    end: '2027-09-23',
    city: 'Londen',
    venue: 'ExCeL London',
    country: 'GB',
    what: 'Vakbeurs met standhouders en een conferentie over e-commerce.',
    visitors: 'Ruim 10.000 bezoekers volgens de organisator',
    url: 'https://www.ecommerceexpo.co.uk/',
  },
  {
    name: 'Shopping Today',
    organizer: 'Thuiswinkel.org',
    start: '2027-10-07',
    city: 'Utrecht',
    venue: 'DeFabrique',
    country: 'NL',
    what: 'Eendaags kennisevent over e-commerce, het publieksevent bij het programma ShoppingTomorrow.',
    url: 'https://www.shoppingtoday.nl/',
  },
  {
    name: 'Emerce EDAY',
    organizer: 'Emerce',
    start: '2027-11-04',
    city: 'Amsterdam',
    venue: 'Kromhouthal',
    country: 'NL',
    what: 'Eendaags congres over digital, marketing en e-commerce, op dezelfde dag als Website van het Jaar.',
    visitors: 'Ruim 2.000 bezoekers volgens Emerce',
    url: 'https://www.emerce.nl/solutions/products/emerce-eday',
  },
];

vakevents.sort((a, b) => a.start.localeCompare(b.start));

/** Events waarvan de datum voor 2027 op CHECKED nog niet bekend was. */
export const nogNietBekend = [
  {
    name: 'ShoppingTomorrow',
    organizer: 'Thuiswinkel.org',
    what: 'Jaarprogramma met expertgroepen. In 2026 was de kick-off in maart en de afsluiting in juni.',
    url: 'https://www.shoppingtomorrow.nl/',
  },
  {
    name: 'NXT Commerce Summit',
    organizer: 'Ask Phill',
    what: 'Eendaags congres voor D2C- en commercemerken. De editie van 2026 was op 5 november in Amsterdam, met volgens de organisator ruim 700 deelnemers.',
    url: 'https://www.nxtcommercesummit.com/',
  },
];

const MONTHS = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];

export function formatRange(start: string, end?: string): string {
  const [, sm, sd] = start.split('-').map(Number);
  if (!end) return `${sd} ${MONTHS[sm - 1]} 2027`;
  const [, em, ed] = end.split('-').map(Number);
  if (em === sm) return ed - sd === 1 ? `${sd} en ${ed} ${MONTHS[sm - 1]} 2027` : `${sd} t/m ${ed} ${MONTHS[sm - 1]} 2027`;
  return `${sd} ${MONTHS[sm - 1]} t/m ${ed} ${MONTHS[em - 1]} 2027`;
}
