import { JAN_EVENT_SIGNUP_URL, DINNER_SIGNUP_URL } from './form';

/**
 * Agenda voor de komende drie maanden, getoond op /join/.
 * Handmatig bijwerken; datums in het verleden vallen automatisch weg.
 * Let op: de site is statisch, na een wijziging opnieuw pushen/deployen.
 */
export interface AgendaItem {
  slug: string;
  type: 'Dinner' | 'Club event' | 'Activiteit' | 'Trip';
  title: string;
  date: string; // ISO, bv. 2026-10-30
  time?: string;
  location: string;
  /** Vrije plekken; alleen tonen bij kleine settings zoals dinners. */
  spotsLeft?: number;
  /** Externe aanmeldlink (Youform). Zonder link is de maillijst de CTA. */
  signupUrl?: string;
  /** Interne eventpagina, bv. /events/the-shift/ */
  detailUrl?: string;
  /** Code van de publieke deellink in de app; de agenda toont dan live de vrije plekken. */
  appEventCode?: string;
  /** Foto van de locatie, bestandsnaam in /public/images/. */
  image?: string;
}

export const agenda: AgendaItem[] = [
  {
    slug: 'dinner-2026-10',
    type: 'Dinner',
    title: 'Club Dinner · oktober',
    date: '2026-10-30',
    time: '18:30',
    location: 'Locatie volgt per mail',
    spotsLeft: 0,
    signupUrl: DINNER_SIGNUP_URL,
  },
  {
    slug: 'club-event-2026-11',
    type: 'Club event',
    title: 'Club Event · Interactive Deep Dive',
    date: '2026-11-21',
    time: '12:00',
    location: 'Landgoed Mariënwaerdt, Beesd',
    detailUrl: '/events/deep-dive-21-november/',
    image: 'marienwaerdt.jpg',
    spotsLeft: 0,
  },
  {
    slug: 'christmas-dinner-2026',
    type: 'Dinner',
    title: 'Christmas Dinner',
    date: '2026-12-18',
    time: '18:30',
    location: 'Foodclub Milo, Veldhoven',
    image: 'foodclub-milo.jpg',
    spotsLeft: 0,
    signupUrl: DINNER_SIGNUP_URL,
  },
  {
    slug: 'club-event-2027-01',
    type: 'Club event',
    title: 'Vanguard Event · The Next Chapter',
    date: '2027-01-23',
    time: '12:00',
    location: 'Kasteel Woerden',
    // Pagina tijdelijk offline (11 dec). Terugzetten: regel hieronder aanzetten en
    // src/pages/events/_the-next-chapter.astro hernoemen zonder underscore.
    // detailUrl: '/events/the-next-chapter/',
    appEventCode: '5RRA5T89',
    signupUrl: JAN_EVENT_SIGNUP_URL,
    image: 'kasteel-woerden.jpg',
  },
  {
    slug: 'coworking-dinner-2027-02',
    type: 'Dinner',
    title: 'Co-working + Dinner',
    date: '2027-02-26',
    time: '13:00',
    location: 'Utrecht · co-working tot 17:00, daarna diner',
    spotsLeft: 12,
    signupUrl: DINNER_SIGNUP_URL,
  },
];

/** Komende items binnen `months` maanden vanaf vandaag, op datum gesorteerd. */
export function upcomingAgenda(months = 3, now = new Date()): AgendaItem[] {
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const end = new Date(start);
  end.setMonth(end.getMonth() + months);
  return agenda
    .filter((item) => {
      const d = new Date(item.date);
      return d >= start && d <= end;
    })
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function formatAgendaDate(iso: string): { weekday: string; day: string; month: string } {
  const d = new Date(iso);
  return {
    weekday: d.toLocaleDateString('nl-NL', { weekday: 'long' }),
    day: d.getDate().toString().padStart(2, '0'),
    month: d.toLocaleDateString('nl-NL', { month: 'short' }).replace('.', '').toUpperCase(),
  };
}
