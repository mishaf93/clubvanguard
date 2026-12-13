/**
 * Financieringsvormen voor /financiering-webshop/. Alleen feiten van KVK, RVO, ondernemersplein.overheid.nl,
 * Qredits en de AFM (gecontroleerd 13 december 2026). Geen rentes, geen namen van commerciële financiers.
 */
export const CHECKED = '13 december 2026';

export interface FinVorm {
  name: string;
  what: string;
  fit: string;
  source: { label: string; url: string };
}

export const vormen: FinVorm[] = [
  {
    name: 'Zakelijke lening bij de bank',
    what: 'Je leent een bedrag en betaalt het in termijnen terug, met rente. De bank wil zien waarvoor je het geld nodig hebt en dat je kunt terugbetalen, onderbouwd met een ondernemingsplan en een financieel plan.',
    fit: 'Voor een investering met een duidelijke terugverdientijd.',
    source: { label: 'Ondernemersplein', url: 'https://ondernemersplein.overheid.nl/zakelijke-lening-of-financiering-regelen-voor-uw-onderneming' },
  },
  {
    name: 'Rekening-courantkrediet',
    what: 'Een doorlopend krediet op je zakelijke rekening, waarop je tot een afgesproken limiet rood mag staan. Je betaalt alleen rente over wat je opneemt.',
    fit: 'KVK noemt het geschikt voor seizoenspatronen, inkooppieken en voorraadfinanciering.',
    source: { label: 'KVK', url: 'https://www.kvk.nl/geldzaken/rekening-courantkrediet/' },
  },
  {
    name: 'BMKB, borgstelling van de overheid',
    what: 'Heb je te weinig onderpand, dan staat de overheid voor een deel garant voor je lening. Je vraagt het niet zelf aan, maar via je bank of financier. Het BMKB-krediet is maximaal €1,5 miljoen en de regeling loopt tot 1 juli 2027.',
    fit: 'Als de bank wil, maar je te weinig zekerheden hebt.',
    source: { label: 'RVO', url: 'https://www.rvo.nl/subsidies-financiering/bmkb' },
  },
  {
    name: 'Qredits',
    what: 'Een stichting zonder winstoogmerk die leningen geeft aan ondernemers, met coaching erbij. Een microkrediet gaat tot €50.000, het MKB Krediet tot €250.000.',
    fit: 'Als de bank niet of niet volledig financiert.',
    source: { label: 'Qredits', url: 'https://www.qredits.nl/zakelijk-krediet/mkb-krediet/' },
  },
  {
    name: 'Voorschot op je omzet',
    what: 'Bij een pinvoorschot los je af met een vast percentage van je omzet, in 3 tot 24 maanden. Voor webshops noemt KVK ook het webvoorschot.',
    fit: 'Voor een snelle, tijdelijke aanvulling op je werkkapitaal.',
    source: { label: 'KVK', url: 'https://www.kvk.nl/geldzaken/snel-een-klein-bedrag-financieren/' },
  },
  {
    name: 'Crowdfunding',
    what: 'Geld ophalen bij een groot publiek: als donatie met een beloning, als lening, als converteerbare lening of in ruil voor aandelen. Platforms voor leningen en aandelen hebben een AFM-vergunning nodig onder de Europese crowdfundingverordening, die geldt tot €5 miljoen per twaalf maanden.',
    fit: 'Als je ook naamsbekendheid wilt, of wilt testen of er vraag is.',
    source: { label: 'AFM', url: 'https://www.afm.nl/nl-nl/sector/crowdfundingplatformen' },
  },
  {
    name: 'Business angel',
    what: 'Iemand die met eigen geld in bedrijven investeert, vaak een (oud-)ondernemer. Volgens KVK meestal tussen €50.000 en €750.000, voor vijf tot tien jaar, in ruil voor aandelen of als (converteerbare) lening.',
    fit: 'Als je naast geld ook ervaring en een netwerk zoekt.',
    source: { label: 'KVK', url: 'https://www.kvk.nl/geldzaken/wat-is-een-business-angel/' },
  },
  {
    name: 'Durfkapitaal en ROM’s',
    what: 'Geld in ruil voor aandelen, dat je niet terugbetaalt zoals een lening. Participatiemaatschappijen investeren volgens KVK meestal vanaf €1 miljoen. De negen regionale ontwikkelingsmaatschappijen (ROM’s) investeren in bedrijven met groeipotentie in hun regio, volgens KVK vanaf €250.000.',
    fit: 'Voor snelle groei waarvoor je een deel van je bedrijf wilt delen.',
    source: { label: 'KVK', url: 'https://www.kvk.nl/geldzaken/risicokapitaal/' },
  },
  {
    name: 'Factoring',
    what: 'Je verkoopt of verpandt openstaande facturen aan een factoringbedrijf en krijgt meestal 80 tot 90 procent van het bedrag vooraf.',
    fit: 'Als je op factuur levert, bijvoorbeeld aan retailers of groothandels.',
    source: { label: 'KVK', url: 'https://www.kvk.nl/geldzaken/factoring/' },
  },
];
