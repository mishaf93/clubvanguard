import { EVENT_SIGNUP_URL } from './form';

/** Handmatig bijwerken zodra er plekken bijkomen of afgaan. */
export const FEATURED_EVENT_SPOTS_LEFT = 0;
export const FEATURED_EVENT_SPOTS_TOTAL = 30;

/** Bij 0 vrije plekken schakelt de site over op wachtlijst-teksten. */
export const FEATURED_EVENT_SOLD_OUT = FEATURED_EVENT_SPOTS_LEFT === 0;

/** Einde van de laatste editie (The Shift, 26 sep 2026). Daarna: 'afgelopen'-modus. */
export const FEATURED_EVENT_END = '2026-09-26T18:00:00+02:00';
export const FEATURED_EVENT_PAST = Date.now() > new Date(FEATURED_EVENT_END).getTime();

export interface VanguardEvent {
  slug: string;
  title: string;
  type: 'Meetup' | 'Dinner' | 'Activiteit' | 'Trip';
  date: string;
  dateLabel: string;
  time: string;
  location: string;
  description: string;
  photo: string;
  signupUrl: string;
  /** Interne landingspagina met het volledige programma. */
  detailUrl?: string;
  featured: boolean;
}

// Fallback agenda. Voor live data: zet PUBLIC_EVENTS_API in .env en run build opnieuw.
export const upcomingEvents: VanguardEvent[] = [
  {
    slug: 'kasteel-maurick-2026',
    title: 'Volgend Club Event',
    type: 'Meetup',
    date: '2026-09-26',
    dateLabel: '26 september',
    time: '13:00 – 17:30',
    location: 'Kasteel Maurick, Vught (Den Bosch)',
    description:
      'Dit keer naar Kasteel Maurick in Vught, met special guest Nils Janssens. Negentig minuten volledig interactief aan het werk met de groep. Alle 30 plekken zijn vergeven: deze editie is uitverkocht. Via de wachtlijst hoor je het als er een plek vrijkomt.',
    photo: 'maurick-hero.jpg',
    signupUrl: EVENT_SIGNUP_URL,
    detailUrl: '/the-shift-event/',
    featured: true,
  },
];

export const featuredEvent = upcomingEvents.find((e) => e.featured) ?? upcomingEvents[0];

/** Afgelopen edities met eigen pagina; getoond als 'terugblik' op /meetups/. */
export interface PastEvent {
  title: string;
  dateLabel: string;
  location: string;
  summary: string;
  photo: string;
  detailUrl: string;
}

export const pastEvents: PastEvent[] = [
  {
    title: 'Interactive Deep Dive',
    dateLabel: '21 november 2026',
    location: 'Landgoed Mariënwaerdt, Beesd',
    summary:
      'Dertig ondernemers op het landgoed. Twee uur interactieve Deep Dive om het jaar scherp af te sluiten, daarna open networking en diner. Volgeboekt.',
    photo: 'mw-hero.jpg',
    detailUrl: '/events/deep-dive-21-november/',
  },
  {
    title: 'The Shift · met Nils Janssens',
    dateLabel: '26 september 2026',
    location: 'Kasteel Maurick, Vught',
    summary:
      'Dertig founders en operators, negentig minuten volledig interactief met Nils Janssens. Uitverkocht. De volgende editie staat in de agenda hierboven.',
    photo: 'maurick-hero.jpg',
    detailUrl: '/the-shift-event/',
  },
];

/** Oudere edities: compacte tegels onder de uitgelichte terugblik, nieuwste eerst. */
export interface ArchiveEvent {
  title: string;
  dateLabel: string;
  note: string;
  photo: string;
  /** Slug van de terugblikpagina in terugblik.ts: /events/terugblik/<slug>/ */
  slug?: string;
}

export const archiveEvents: ArchiveEvent[] = [
  {
    title: "Faro, Portugal",
    dateLabel: 'Mei 2026',
    note: "Trip. Een week bouwen met AI in een villa in de Algarve.",
    photo: 'past-2026-05-faro.jpg',
    slug: 'faro-2026',
  },
  {
    title: "Landgoed Salentein, Nijkerk",
    dateLabel: '28 maart 2026',
    note: "Jamor de Jong over AI en leiderschap, daarna private dining.",
    photo: 'past-2026-03-salentein.jpg',
    slug: 'salentein-2026',
  },
  {
    title: "LEEFFabriek, Arnhem",
    dateLabel: '31 januari 2026',
    note: "New Year's Meetup in een oude steenfabriek aan het water.",
    photo: 'past-2026-01-arnhem.jpg',
    slug: 'leeffabriek-2026',
  },
  {
    title: "The Anthony Hotel, Utrecht",
    dateLabel: '22 november 2025',
    note: "Winter Special in een oud klooster: round tables en één focuspunt voor 2026.",
    photo: 'past-2025-11-utrecht.jpg',
    slug: 'anthony-hotel-2025',
  },
  {
    title: "LIEMES Food District, Utrecht",
    dateLabel: '20 september 2025',
    note: "Open netwerkborrel.",
    photo: 'past-2025-09-liemes.jpg',
    slug: 'liemes-2025',
  },
  {
    title: "Catharijnekade, Utrecht",
    dateLabel: '19 juli 2025',
    note: "Open netwerkborrel.",
    photo: 'past-2025-07-utrecht.jpg',
    slug: 'utrecht-2025-07',
  },
  {
    title: "Landgoed Flora Batava, Breukelen",
    dateLabel: '29 maart 2025',
    note: "Twee gastsprekers. Uitverkocht.",
    photo: 'past-2025-03-flora-batava.jpg',
    slug: 'flora-batava-2025',
  },
  {
    title: "Club Seven, Utrecht",
    dateLabel: '25 januari 2025',
    note: "Workshopdag om het nieuwe jaar scherp te stellen.",
    photo: 'past-2025-01-utrecht.jpg',
    slug: 'utrecht-2025-01',
  },
  {
    title: "De Landgoederij, Bunnik",
    dateLabel: '23 november 2024',
    note: "Gastspreker en interactieve workshop.",
    photo: 'past-2024-11-bunnik.jpg',
    slug: 'bunnik-2024',
  },
  {
    title: 'Utrecht',
    dateLabel: '2 augustus 2024',
    note: 'Deep Dive Session.',
    photo: 'past-2024-08-utrecht.jpg',
    slug: 'utrecht-2024-08',
  },
  {
    title: 'Alicante',
    dateLabel: 'Mei 2024',
    note: 'Trip. International Mastermind.',
    photo: 'past-2024-05-alicante.jpg',
    slug: 'alicante-2024',
  },
  {
    title: 'Vught',
    dateLabel: '13 april 2024',
    note: '',
    photo: 'past-2024-04-vught.jpg',
    slug: 'vught-2024',
  },
  {
    title: 'Breda',
    dateLabel: 'December 2023',
    note: '',
    photo: 'past-2023-12-breda.jpg',
    slug: 'breda-2023-12',
  },
  {
    title: 'Breda',
    dateLabel: '10 oktober 2023',
    note: '',
    photo: 'past-2023-10-breda.jpg',
    slug: 'breda-2023-10',
  },
  {
    title: 'Kasteel Montfoort',
    dateLabel: '11 mei 2023',
    note: 'Ons allereerste event.',
    photo: 'past-2023-05-montfoort.jpg',
    slug: 'montfoort-2023',
  },
];

export const eventCategories = [
  {
    title: 'Club events',
    text: 'Grotere bijeenkomsten met sterke sprekers, high level executives en doorgewinterde ondernemers.',
    photo: 'dinner.jpg',
    flip: true,
  },
  {
    title: 'Clubactiviteiten',
    text: 'Van relaxte uitjes tot actieve ervaringen. Plezier, herinneringen en sterkere banden tussen leden.',
    photo: 'activiteit.jpg',
  },
  {
    title: 'Diners & roundtables',
    text: 'Kleinere settings met geselecteerde leden. Diepgang en eerlijke input van ondernemers op niveau.',
    photo: 'club-event.jpg',
    flip: true,
  },
  {
    title: 'International Trips',
    text: 'Reizen en meetups over de hele wereld. Van Nederland of Spanje tot de Canton Fair in Guangzhou.',
    photo: 'pillars-trips.jpg',
  },
];
