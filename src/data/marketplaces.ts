/**
 * Marketplaces voor Nederlandse verkopers, voor /marketplaces-nederland/.
 * Alleen feiten van de verkoperspagina's, persberichten of newsrooms van de platforms zelf.
 * Geen kosten of commissies. Bij wijzigingen CHECKED bijwerken.
 */
export const CHECKED = '11 december 2026';

export interface Marketplace {
  name: string;
  program: string;
  /** Waar je verkoopt met een Nederlands bedrijf. */
  markets: string;
  /** Wie mag aansluiten. */
  access?: string;
  /** Fulfilment van het platform zelf, of zelf verzenden. */
  logistics?: string;
  /** Wat het platform anders maakt voor een merk. */
  unique: string;
  url: string;
}

export const marketplaces: Marketplace[] = [
  {
    name: 'bol',
    program: 'Verkopen via bol',
    markets: 'Nederland en België.',
    access: 'Je hebt een inschrijving bij de KvK of KBO, een btw-nummer en producten met een EAN nodig. Na je aanmelding volgt een screening.',
    logistics: 'Logistiek via bol doet opslag, verzending en retouren. Zelf verzenden kan ook.',
    unique: 'Volgens bol zelf de grootste marketplace van Nederland en België, met 13 miljoen klanten.',
    url: 'https://partnerplatform.bol.com/nl/cdp/verkopen-via-bol-als-nlbe-partner',
  },
  {
    name: 'Amazon',
    program: 'Amazon Seller Central',
    markets: 'Amazon.nl bestaat sinds maart 2020. Met hetzelfde account verkoop je ook in de andere Europese Amazon-winkels, zoals Duitsland, Frankrijk, België, Italië, Spanje, Polen en Zweden.',
    access: 'Open voor bedrijven. Je registreert je met je bedrijfsgegevens, btw-nummer en een identiteitsbewijs.',
    logistics: 'Fulfilment by Amazon (FBA), ook als Pan-Europese FBA. Zelf verzenden kan ook.',
    unique: 'Met Pan-Europese FBA verdeelt Amazon je voorraad over magazijnen in meerdere landen.',
    url: 'https://sell.amazon.nl/',
  },
  {
    name: 'Kaufland',
    program: 'Kaufland Global Marketplace',
    markets: 'Kaufland.nl is live sinds 8 september 2026. Met één account verkoop je in negen landen: Nederland, Duitsland, Frankrijk, Italië, Spanje, Polen, Oostenrijk, Tsjechië en Slowakije.',
    logistics: 'Je verzendt zelf. Voor leveringen naar Duitsland, Tsjechië en Slowakije is er Fulfilment by Kaufland.',
    unique: 'Kaufland noemt het zelf het grootste marktplaatsnetwerk uit Europa.',
    url: 'https://www.kauflandglobalmarketplace.com/',
  },
  {
    name: 'TikTok Shop',
    program: 'TikTok Shop Seller Center',
    markets: 'Live in Nederland sinds 15 juni 2026, tegelijk met België, Oostenrijk en Polen. Daarvoor al in onder meer Duitsland, Frankrijk, Italië, Spanje en Ierland.',
    access: 'Je bedrijf moet in het handelsregister staan, met een btw-nummer. Je doorloopt een identiteits- en adrescontrole.',
    logistics: 'Je verzendt via de logistieke partners en goedgekeurde vervoerders van TikTok Shop.',
    unique: 'Je verkoopt via video en live, en creators kunnen je producten als affiliate promoten tegen commissie.',
    url: 'https://seller-nl.tiktok.com/',
  },
  {
    name: 'MediaMarkt',
    program: 'MediaMarkt Marketplace',
    markets: 'Nederland, en ook in België.',
    access: 'Je meldt je aan met je KvK-nummer en categorie, daarna volgt een verificatie. Volgens MediaMarkt ben je binnen twee weken live.',
    unique: 'Voor elektronica, huishouden, keukenapparatuur, verzorging, smart home en tuin en klussen.',
    url: 'https://www.mediamarkt.nl/nl/about-us/marketplace',
  },
  {
    name: 'Decathlon',
    program: 'Verkopen via Decathlon',
    markets: 'Externe verkopers staan op decathlon.nl.',
    access: 'Je meldt je aan via een formulier, en volgens Decathlon moeten merken aan heel wat eisen voldoen.',
    unique: 'Alleen sport, ingedeeld per sport. Gerepareerde en refurbished producten hebben eigen categorieën.',
    url: 'https://www.decathlon.nl/c/lp/verkopen-via-decathlon_f0f4eeb3-fcc5-451b-9345-cba08c625bba',
  },
  {
    name: 'ANWB',
    program: 'ANWB Marketplace',
    markets: 'Alleen anwb.nl. Gestart op 18 september 2024 met vijftien geselecteerde verkopers.',
    access: 'De ANWB werkt met strikte selectiecriteria voor verkopers en producten.',
    logistics: 'De verkoper verzendt zelf.',
    unique: 'Producten die bij de ANWB passen, zoals auto- en fietsaccessoires, kamperen, reisbagage en kleding.',
    url: 'https://www.anwb.nl/over-anwb/nieuws/2024/anwb-lanceert-nieuwe-marketplace',
  },
  {
    name: 'Zalando',
    program: 'Zalando Partner Program',
    markets: 'Vijfentwintig Europese markten, waaronder Nederland.',
    access: 'Zalando nodigt merken zelf uit.',
    logistics: 'Zalando Fulfillment Solutions, of zelf verzenden.',
    unique: 'Mode, schoenen, lifestyle en beauty, voor ongeveer 52 miljoen actieve klanten.',
    url: 'https://partner.zalando.com/',
  },
  {
    name: 'OTTO',
    program: 'OTTO Market',
    markets: 'Alleen otto.de, dus de Duitse markt.',
    access: 'Open voor bedrijven uit onder meer Nederland (B.V., N.V. of V.O.F.) met een btw-nummer en OSS-registratie.',
    unique: 'Een gesloten marktplaats met eigen productvoorwaarden, gericht op Duitse klanten.',
    url: 'https://www.otto.market/en/howitworks/requirements.html',
  },
];
