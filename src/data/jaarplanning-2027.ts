/**
 * Jaarplanning 2027 van de club op maandniveau (Misha, 11 december 2026), voor /e-commerce-events-2027/.
 * Events met een vaste datum staan in agenda.ts en hoeven hier niet in. Zodra een datum vaststaat:
 * regel hier weghalen en het event in agenda.ts zetten, dan verschijnt het vanzelf met datum.
 */
export interface PlanItem {
  month: number; // 1-12
  /** 'eind' zet het item achteraan in de maand en toont "Eind maart 2027". */
  when?: 'begin' | 'eind';
  title: string;
  note: string;
}

export const jaarplanning2027: PlanItem[] = [
  { month: 3, when: 'eind', title: 'Flagship Event', note: 'Het grote club event van het voorjaar. Datum en locatie volgen.' },
  { month: 4, title: 'Co-working + Dinner', note: 'Samen werken in de middag, daarna aan tafel. Datum en locatie volgen.' },
  { month: 4, title: 'Padeltoernooi', note: 'Clubactiviteit. Datum en locatie volgen.' },
  { month: 5, title: 'International Meetup', note: 'Met de club naar het buitenland. Bestemming en datum volgen.' },
  { month: 7, title: 'Padeltoernooi', note: 'Clubactiviteit. Datum en locatie volgen.' },
  { month: 8, title: 'Co-working + Dinner', note: 'Samen werken in de middag, daarna aan tafel. Datum en locatie volgen.' },
  { month: 9, title: 'Club Event', note: 'Datum en locatie volgen.' },
  { month: 10, title: 'Co-working + Dinner', note: 'Samen werken in de middag, daarna aan tafel. Datum en locatie volgen.' },
  { month: 11, title: 'Club Event · Deep Dive', note: 'Een middag de diepte in met de hele club. Datum en locatie volgen.' },
  { month: 12, title: 'Christmas Dinner', note: 'Het jaar afsluiten aan tafel. Datum en locatie volgen.' },
];
