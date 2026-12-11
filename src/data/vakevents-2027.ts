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
  country: 'NL' | 'BE' | 'DE' | 'ES' | 'GB';
  what: string;
  url: string;
}

export const vakevents: VakEvent[] = [
  {
    name: 'E-commerce Berlin Expo',
    organizer: 'E-commerce Berlin Expo',
    start: '2027-02-17',
    end: '2027-02-18',
    city: 'Berlijn',
    venue: 'Messe Berlin',
    country: 'DE',
    what: 'B2B-beurs met standhouders en een conferentie over e-commerce.',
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
    url: 'https://www.emerce.nl/solutions/products/emerce-eday',
  },
];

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
    what: 'Eendaags congres voor D2C- en commercemerken. De editie van 2026 was op 5 november in Amsterdam.',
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
