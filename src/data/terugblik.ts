/**
 * Terugblikpagina's van eerdere edities: /events/terugblik/<slug>/
 * De slug moet ook op de tegel in archiveEvents (events.ts) staan.
 * Blokken wisselen elkaar af: tekst, twee foto's, foto met tekst,
 * dagprogramma, brede foto.
 */
export interface Photo {
  src: string;
  alt: string;
}

export type TerugblikBlock =
  | { type: 'text'; heading?: string; paragraphs: string[] }
  | { type: 'duo'; photos: [Photo, Photo] }
  | { type: 'split'; photo: Photo; heading?: string; paragraphs: string[]; flip?: boolean }
  | { type: 'programme'; heading: string; items: { time: string; label: string }[] }
  | { type: 'wide'; photo: Photo; caption?: string };

export interface Terugblik {
  /** Door Misha nagelopen en akkoord. Alleen goedgekeurde pagina's gaan mee in de live build. */
  approved?: boolean;
  headline: string;
  /** Eén of twee zinnen; staat groot bovenaan en in de zoekresultaten. */
  intro: string;
  hero: string;
  blocks: TerugblikBlock[];
}

const alle: Record<string, Terugblik> = {
  'montfoort-2023': {
    headline: 'Ons allereerste event.',
    intro: 'Op 11 mei 2023 kwamen we voor het eerst offline samen, op Kasteel Montfoort.',
    hero: 'montfoort-2023-a.jpg',
    blocks: [
      {
        type: 'duo',
        photos: [
          { src: 'montfoort-2023-c.jpg', alt: 'Inloop met koffie in de zaal van Kasteel Montfoort' },
          { src: 'montfoort-2023-d.jpg', alt: 'Spreker bij de flip-over voor de groep' },
        ],
      },
      {
        type: 'text',
        heading: 'De eerste keer in één zaal.',
        paragraphs: [
          'De dag begon met koffie en kennismaken. Voor het eerst stond de hele groep bij elkaar in één ruimte, en dat merkte je meteen: binnen een kwartier was iedereen in gesprek.',
          'Daarna gingen de stoelen in rijen en stonden er sprekers voor de groep, met de flip-over ernaast.',
        ],
      },
      {
        type: 'split',
        photo: { src: 'montfoort-2023-b.jpg', alt: 'De zaal applaudisseert voor de sprekers' },
        heading: 'Sprekers voor de groep.',
        paragraphs: [
          'Op de flip-over stond één woord bovenaan: trust. De zaal vulde het vel zelf, met een muur van post-its.',
          'Dat woord is blijven hangen. Een club werkt alleen als je elkaar durft te vertellen wat er echt speelt in je bedrijf.',
        ],
      },
      {
        type: 'split',
        flip: true,
        photo: { src: 'montfoort-2023-e.jpg', alt: 'Lunch buiten bij Kasteel Montfoort' },
        heading: 'Lunch buiten bij het kasteel.',
        paragraphs: [
          'Tussen de sessies door lunch in de buitenlucht. Daar ontstonden de gesprekken waar het om draait: wat werkt bij jou, waar loop je op vast, wie moet ik kennen.',
        ],
      },
      {
        type: 'split',
        photo: { src: 'montfoort-2023-f.jpg', alt: 'Deelnemers werken met kaarten en stiften aan een statafel' },
        heading: 'In de middag zelf aan het werk.',
        paragraphs: [
          'Na de lunch ging de groep uit elkaar in kleine groepjes, aan statafels met kaarten en stiften. Minder luisteren, meer doen.',
        ],
      },
      {
        type: 'wide',
        photo: { src: 'montfoort-2023-g.jpg', alt: 'De hele groep in een kring aan het eind van de dag' },
        caption: 'Aan het eind van de dag: de hele groep in één kring.',
      },
      {
        type: 'text',
        heading: 'Hier begon het.',
        paragraphs: [
          'De hele dag is gefilmd. De aftermovie en de reacties van de deelnemers waren de eerste beelden van Club Vanguard.',
          'Alles wat daarna kwam, van Alicante en Faro tot Kasteel Maurick, bouwt voort op deze dag.',
        ],
      },
    ],
  },

  'anthony-hotel-2025': {
    approved: true,
    headline: 'Winter Special in een oud klooster.',
    intro: 'Op 22 november 2025 sloten we het jaar af in The Chapel van The Anthony Hotel in Utrecht. Een middag round tables over 2025, en voor iedereen één focuspunt voor 2026.',
    hero: 'anthony-2025-a.jpg',
    blocks: [
      {
        type: 'duo',
        photos: [
          { src: 'anthony-2025-zaal1.jpg', alt: 'De kapel met het houten balkon en de groep aan statafels' },
          { src: 'anthony-2025-tafel1.jpg', alt: 'Ondernemers in gesprek aan de statafels, één legt iets uit met een pen in de hand' },
        ],
      },
      {
        type: 'text',
        heading: 'Twee uur aan de round tables.',
        paragraphs: [
          'Geen spreker en geen slides. Van half twee tot half vier was de kapel van de groep zelf. Een paar statafels, aan elke tafel een handvol ondernemers, en twee vragen: wat werkte er dit jaar, en wat ga je anders doen?',
          'Na elke ronde schoof iedereen door naar een andere tafel. Andere mensen, dezelfde vragen, en elke keer een antwoord waar je zelf iets aan had.',
        ],
      },
      {
        type: 'split',
        photo: { src: 'anthony-2025-bord1.jpg', alt: 'Een deelnemer plakt zijn focuskaart op het bord' },
        heading: 'Eén focuspunt voor 2026.',
        paragraphs: [
          'Aan het eind schreef iedereen één focuspunt voor 2026 op een kaart en plakte die vooraan op het bord. Geen lijst met goede voornemens, maar het ene ding waar het komend jaar om draait.',
          'Toen de middag voorbij was, hingen er zo’n dertig.',
        ],
      },
      {
        type: 'duo',
        photos: [
          { src: 'anthony-2025-tafel3.jpg', alt: 'Vier ondernemers in discussie rond een statafel' },
          { src: 'anthony-2025-bord2.jpg', alt: 'Twee deelnemers bij het bord met de focuskaarten' },
        ],
      },
      {
        type: 'text',
        heading: 'En wat willen jullie van de club?',
        paragraphs: [
          'We draaiden de vraag ook om: wat wil je in 2026 terugzien bij Vanguard? Daar kwam veel uit, en het is gelukt.',
          'Het duidelijkste voorbeeld: uit deze middag kwam het idee voor een trip naar het buitenland. Een half jaar later zaten we met dertien ondernemers in een villa in Portugal.',
        ],
      },
      {
        type: 'split',
        flip: true,
        photo: { src: 'anthony-2025-e.jpg', alt: 'Vanguard-notitieboeken en pennen op tafel' },
        heading: 'Voor iedereen een notitieboek.',
        paragraphs: [
          'Op tafel lag voor iedereen een Vanguard-notitieboek klaar. Wat je aan de round tables ophaalde, nam je zo mee naar huis.',
        ],
      },
      {
        type: 'duo',
        photos: [
          { src: 'anthony-2025-diner1.jpg', alt: 'De groep lachend aan de lange tafel onder de bakstenen bogen' },
          { src: 'anthony-2025-diner2.jpg', alt: 'De lange tafel in het restaurant van het hotel, gezien in de lengte' },
        ],
      },
      {
        type: 'text',
        heading: 'Daarna aan tafel.',
        paragraphs: [
          'Na de borrel schoven we aan in het restaurant van het hotel: één lange tafel onder de bakstenen bogen en een driegangendiner. De gesprekken van de middag gingen daar gewoon door.',
        ],
      },
    ],
  },

  'breda-2023-10': {
    headline: 'Drie sessies, één kring.',
    intro: 'Op 10 oktober 2023 kwamen we met zo’n vijfentwintig ondernemers samen in Breda.',
    hero: 'breda-2023-10-a.jpg',
    blocks: [
      {
        type: 'duo',
        photos: [
          { src: 'breda-2023-10-c.jpg', alt: 'Deelnemers met notitieboeken luisteren naar een spreker' },
          { src: 'breda-2023-10-b.jpg', alt: 'Presentatie over membership en de verdeling van disciplines' },
        ],
      },
      {
        type: 'text',
        heading: 'Wat de club haar leden oplevert.',
        paragraphs: [
          'Een deel van de dag ging over Vanguard zelf: wat de community haar leden oplevert en hoe we de groep samenstellen.',
          'Op de slide stond het letterlijk: we streven naar een zo gelijk mogelijke verdeling over verschillende disciplines. Zo zit er voor elke vraag iemand in de zaal die het al heeft opgelost.',
        ],
      },
      {
        type: 'split',
        photo: { src: 'breda-2023-10-a.jpg', alt: 'De zaal in Breda tijdens een sessie' },
        heading: 'Drie sessies op één dag.',
        paragraphs: [
          'Verdeeld over de dag stonden er drie sessies op het programma, met de lunch ertussen. Een van de sprekers ging terug naar zijn begin in online adverteren, in 1997, en sloot af met zijn final thoughts voor de groep.',
        ],
      },
      {
        type: 'split',
        flip: true,
        photo: { src: 'breda-2023-10-d.jpg', alt: 'De groep staat in een kring met de armen over elkaars schouders' },
        heading: 'Afsluiten in een kring.',
        paragraphs: [
          'Aan het eind van de middag stond iedereen in één kring, armen over elkaars schouders, in het laatste zonlicht.',
        ],
      },
      {
        type: 'wide',
        photo: { src: 'breda-2023-10-e.jpg', alt: 'Groepsfoto bij de Club Vanguard-banner' },
        caption: 'De groep van 10 oktober 2023 bij de banner met de waarden van de club.',
      },
    ],
  },

  'breda-2023-12': {
    headline: 'Terug in Breda, vlak voor de kerst.',
    intro: 'In december 2023 sloten we het jaar af op dezelfde plek in Breda, dit keer met kerstgroen in de ramen.',
    hero: 'breda-2023-12-a.jpg',
    blocks: [
      {
        type: 'duo',
        photos: [
          { src: 'breda-2023-12-b.jpg', alt: 'Spreker bij het scherm en de flip-over' },
          { src: 'breda-2023-12-e.jpg', alt: 'Twee deelnemers in gesprek tijdens de koffiepauze' },
        ],
      },
      {
        type: 'split',
        photo: { src: 'breda-2023-12-c.jpg', alt: 'Presentatie met de slide Het hart van Vanguard' },
        heading: 'Het hart van Vanguard.',
        paragraphs: [
          'Op de slide met die titel stonden de waarden van de club. Eén ervan werd die dag doorgestreept: actieve bijdrage maakte plaats voor brotherhood en sisterhood.',
          'Groei gedreven, onvoorwaardelijk delen en integriteit bleven staan.',
        ],
      },
      {
        type: 'split',
        flip: true,
        photo: { src: 'breda-2023-12-d.jpg', alt: 'De groep zit met gesloten ogen tijdens een begeleide oefening' },
        heading: 'Even de ogen dicht.',
        paragraphs: [
          'Tussen de sessies door een begeleide oefening: de hele groep stil, ogen dicht, handen in de schoot. Even uit het hoofd, voordat het gesprek verderging.',
        ],
      },
      {
        type: 'text',
        heading: 'Een dag met ruimte.',
        paragraphs: [
          'Sessies met het scherm en de flip-over, een groepsgesprek en koffiepauzes waarin het gewoon doorging. Er werd die dag veel gelachen.',
        ],
      },
    ],
  },

  'vught-2024': {
    headline: 'Het klimbos in.',
    intro: 'Op 13 april 2024 geen zaal en geen slides: we gingen met de groep het klimbos in bij Vught.',
    hero: 'vught-2024-a.jpg',
    blocks: [
      {
        type: 'duo',
        photos: [
          { src: 'vught-2024-b.jpg', alt: 'De groep in klimuitrusting bij het begin van de routes' },
          { src: 'vught-2024-c.jpg', alt: 'Drie deelnemers lachen terwijl ze hun klimgordel omdoen' },
        ],
      },
      {
        type: 'text',
        heading: 'Eerst zekeren, dan klimmen.',
        paragraphs: [
          'Helm op, gordel om en de keuze uit de groene of de blauwe route. Wie elkaar vooral kende van gesprekken over marges en advertenties, stond nu samen op een plateau hoog tussen de dennen.',
        ],
      },
      {
        type: 'split',
        photo: { src: 'vught-2024-d.jpg', alt: 'Twee klimmers op een hoog plateau rond een paal' },
        heading: 'Hoog tussen de bomen.',
        paragraphs: [
          'Een klimparcours laat snel zien wie voorop gaat, wie aanmoedigt en wie even een zetje nodig heeft. Dat neem je mee terug naar de gesprekken over je bedrijf.',
        ],
      },
      {
        type: 'split',
        flip: true,
        photo: { src: 'vught-2024-e.jpg', alt: 'Een deel van de groep op een zonnig terras' },
        heading: 'Daarna het terras op.',
        paragraphs: [
          'Na het klimmen met z’n allen in de zon aan tafel.',
        ],
      },
    ],
  },

  'alicante-2024': {
    headline: 'Met de club naar Alicante.',
    intro: 'In mei 2024 gingen we voor het eerst met de club naar het buitenland: een villa bij Alicante.',
    hero: 'alicante-2024-a.jpg',
    blocks: [
      {
        type: 'duo',
        photos: [
          { src: 'alicante-2024-b.jpg', alt: 'Samen de tafel dekken onder de pergola bij de buitenkeuken' },
          { src: 'alicante-2024-c.jpg', alt: 'Tafeltennis op het terras van de villa' },
        ],
      },
      {
        type: 'text',
        heading: 'Samen in één huis.',
        paragraphs: [
          'Geen hotel met losse kamers, maar één villa. Samen de tafel dekken onder de pergola, koken in de buitenkeuken en tussendoor een potje tafeltennis op het terras.',
          'Overdag ging de laptop open op de veranda. Werken aan je eigen bedrijf, met mensen om je heen die hetzelfde doen.',
        ],
      },
      {
        type: 'split',
        photo: { src: 'alicante-2024-e.jpg', alt: 'De groep eet buiten aan tafel bij de villa' },
        heading: 'Elke avond dezelfde tafel.',
        paragraphs: [
          'De beste gesprekken van zo’n week staan in geen enkel programma. Ze ontstaan aan tafel, als de laptops dicht zijn.',
        ],
      },
      {
        type: 'split',
        flip: true,
        photo: { src: 'alicante-2024-d.jpg', alt: 'Een deel van de groep in een restaurant in Alicante' },
        heading: 'De stad in.',
        paragraphs: [
          'Tussendoor naar de stad: over de boulevard met de palmen, langs de haven en ’s avonds uit eten.',
        ],
      },
      {
        type: 'wide',
        photo: { src: 'alicante-2024-a.jpg', alt: 'De groep op de boulevard in Alicante' },
        caption: 'Op de boulevard in Alicante, mei 2024.',
      },
    ],
  },

  'utrecht-2024-08': {
    headline: 'Deep Dive Session in Utrecht.',
    intro: 'Op 2 augustus 2024 zaten we met een kleine groep rond de tafel in Utrecht voor een Deep Dive Session.',
    hero: 'utrecht-2024-08-a.jpg',
    blocks: [
      {
        type: 'duo',
        photos: [
          { src: 'utrecht-2024-08-c.jpg', alt: 'Deelnemers schrijven aan tafel tijdens de sessie' },
          { src: 'utrecht-2024-08-b.jpg', alt: 'Twee deelnemers luisteren met hun aantekeningen voor zich' },
        ],
      },
      {
        type: 'text',
        heading: 'Een kleine groep, één tafel.',
        paragraphs: [
          'Geen podium en geen publiek. De tafels stonden in een U, de flip-over ernaast, en iedereen had pen en papier voor zich.',
          'Een Deep Dive is werken: je eigen vraagstuk op tafel, en de rest van de groep die meedenkt.',
        ],
      },
      {
        type: 'split',
        photo: { src: 'utrecht-2024-08-d.jpg', alt: 'Drie deelnemers in gesprek aan tafel' },
        heading: 'Doorvragen tot het klopt.',
        paragraphs: [
          'Met zo’n kleine groep is er geen plek om achterover te leunen. Iedereen komt aan bod, en iedereen denkt mee met de ander.',
        ],
      },
      {
        type: 'split',
        flip: true,
        photo: { src: 'utrecht-2024-08-e.jpg', alt: 'Een bord gegrilde gamba’s bij het diner na afloop' },
        heading: 'Afsluiten aan tafel.',
        paragraphs: [
          'De dag eindigde zoals de meeste Vanguard-dagen: samen eten.',
        ],
      },
    ],
  },

  'bunnik-2024': {
    headline: 'Club Vanguard November Edition.',
    intro: 'Op 23 november 2024 kwamen we samen bij De Landgoederij in Bunnik, voor een dag met een gastspreker en een interactieve workshop.',
    hero: 'bunnik-2024-a.jpg',
    blocks: [
      {
        type: 'duo',
        photos: [
          { src: 'bunnik-2024-d.jpg', alt: 'Deelnemers werken in groepjes aan ronde tafels' },
          { src: 'bunnik-2024-c.jpg', alt: 'Vier ondernemers in gesprek bij de inloop' },
        ],
      },
      {
        type: 'programme',
        heading: 'Zo liep de dag.',
        items: [
          { time: '11:15', label: 'Inloop' },
          { time: '12:00', label: 'Lunch' },
          { time: '13:00', label: 'Welkomstsessie' },
          { time: '13:30', label: 'Gastspreker' },
          { time: '14:30', label: 'Interactieve value sessie' },
          { time: '16:15', label: 'Closing' },
          { time: '16:30', label: 'Netwerken' },
          { time: '18:00', label: 'Diner op locatie, voor wie bleef' },
        ],
      },
      {
        type: 'split',
        photo: { src: 'bunnik-2024-b.jpg', alt: 'De gastspreker voor zijn presentatie' },
        heading: 'Een ondernemer uit de praktijk.',
        paragraphs: [
          'De gast van de dag: een ondernemer met een marketingbureau en een b2b-abonnementsdienst die bijna tienduizend bestellingen per week verwerkt.',
          'Na zijn sessie volgde een interactieve workshop. Iedereen ging naar huis met nieuwe ideeën en een plan van aanpak voor de maanden erna.',
        ],
      },
      {
        type: 'split',
        flip: true,
        photo: { src: 'bunnik-2024-e.jpg', alt: 'De groep aan tafel bij het diner' },
        heading: 'Daarna aan tafel.',
        paragraphs: [
          'Wie bleef, schoof na de borrel aan voor het diner op de locatie zelf.',
        ],
      },
      {
        type: 'wide',
        photo: { src: 'bunnik-2024-a.jpg', alt: 'Groepsfoto van 23 november 2024 in Bunnik' },
        caption: 'De groep van 23 november 2024.',
      },
    ],
  },

  'utrecht-2025-01': {
    headline: 'Het jaar scherpstellen.',
    intro: 'Op 25 januari 2025 begonnen we het jaar met een kleine groep bij Club Seven in Utrecht, met een workshopdag in twee delen.',
    hero: 'utrecht-2025-01-a.jpg',
    blocks: [
      {
        type: 'duo',
        photos: [
          { src: 'utrecht-2025-01-c.jpg', alt: 'Deelnemers werken in groepjes aan tafels' },
          { src: 'utrecht-2025-01-d.jpg', alt: 'Twee ondernemers in overleg met open notitieboeken' },
        ],
      },
      {
        type: 'text',
        heading: 'Een dag om te werken.',
        paragraphs: [
          'Januari is het moment om je jaar scherp te stellen. Daarom geen losse inspiratie, maar een dag waarin iedereen aan zijn eigen plan zat, met de groep als klankbord.',
          'We openden met de Club Vanguard roadmap voor 2025. Daarna kwamen er case studies voorbij, waaronder een VA-agency voor e-commerce merken.',
        ],
      },
      {
        type: 'programme',
        heading: 'Zo liep de dag.',
        items: [
          { time: '11:30', label: 'Inloop' },
          { time: '12:00', label: 'Lunch' },
          { time: '13:00', label: 'Welkom en de roadmap voor 2025' },
          { time: '13:30', label: 'Interactieve workshop, deel 1' },
          { time: '14:45', label: 'Interactieve workshop, deel 2' },
          { time: '16:45', label: 'Afsluiting' },
          { time: '17:00', label: 'Netwerken' },
          { time: '18:00', label: 'Diner in het restaurant beneden' },
        ],
      },
      {
        type: 'split',
        photo: { src: 'utrecht-2025-01-b.jpg', alt: 'Een deelnemer presenteert zijn uitwerking bij de flip-over' },
        heading: 'Je plan voor de groep.',
        paragraphs: [
          'Aan tafel uitwerken, daarna naar voren. De flip-over stond aan het eind van de dag vol met schema’s van de deelnemers zelf.',
        ],
      },
      {
        type: 'wide',
        photo: { src: 'utrecht-2025-01-e.jpg', alt: 'Groepsfoto van 25 januari 2025 bij Club Seven' },
        caption: 'De groep van 25 januari 2025.',
      },
    ],
  },

  'flora-batava-2025': {
    headline: 'Twee gastsprekers aan de Vecht.',
    intro: 'Op 29 maart 2025 waren we te gast op landgoed Flora Batava in Breukelen. Geen workshop dit keer: de dag stond in het teken van inspireren en connecten. Uitverkocht.',
    hero: 'flora-batava-2025-a.jpg',
    blocks: [
      {
        type: 'duo',
        photos: [
          { src: 'flora-batava-2025-b.jpg', alt: 'De zaal op Flora Batava tijdens een sessie' },
          { src: 'flora-batava-2025-c.jpg', alt: 'Ondernemers in gesprek met koffie bij de ramen aan het water' },
        ],
      },
      {
        type: 'text',
        heading: 'Twee verhalen uit de praktijk.',
        paragraphs: [
          'De eerste spreker was 21 jaar. Hij hielp meerdere merken naar hun eerste maanden boven het miljoen en runt een VA-agency met meer dan veertig mensen.',
          'De tweede verkocht de grootste truckwash van Europa, investeert sindsdien en leidt een marketingbureau. Na elk verhaal was er ruimte voor vragen uit de zaal.',
        ],
      },
      {
        type: 'programme',
        heading: 'Zo liep de dag.',
        items: [
          { time: '11:00', label: 'Inloop' },
          { time: '12:00', label: 'Lunch' },
          { time: '13:00', label: 'Gastspreker 1, met Q&A' },
          { time: '14:15', label: 'Gastspreker 2, met Q&A' },
          { time: '15:30', label: 'Game Plan' },
          { time: '16:00', label: 'Netwerken' },
          { time: '18:00', label: 'Diner, voor wie bleef' },
        ],
      },
      {
        type: 'split',
        photo: { src: 'flora-batava-2025-e.jpg', alt: 'Het Goals Worksheet van de dag op een stoel' },
        heading: 'Het Game Plan.',
        paragraphs: [
          'Inspiratie zonder vervolg is na een week weg. Daarom sloot het programma af met het Game Plan: drie doelen op papier, per doel de drie taken die er elke maand voor nodig zijn, en je handtekening eronder.',
        ],
      },
      {
        type: 'split',
        flip: true,
        photo: { src: 'flora-batava-2025-d.jpg', alt: 'Netwerken op het terras aan het water' },
        heading: 'Het terras aan het water.',
        paragraphs: [
          'Daarna naar buiten, het terras op. Eind maart, de eerste zon, en niemand die haast had om naar huis te gaan.',
        ],
      },
      {
        type: 'wide',
        photo: { src: 'flora-batava-2025-a.jpg', alt: 'Groepsfoto op het gazon voor het landhuis' },
        caption: 'De groep van 29 maart 2025 op het gazon van Flora Batava.',
      },
    ],
  },

  'utrecht-2025-07': {
    headline: 'Open netwerkborrel in Utrecht.',
    intro: 'Op 19 juli 2025 zetten we de deuren open: een high level e-com netwerkborrel aan de Catharijnekade in Utrecht, ook voor ondernemers van buiten de club.',
    hero: 'utrecht-2025-07-a.jpg',
    blocks: [
      {
        type: 'duo',
        photos: [
          { src: 'utrecht-2025-07-c.jpg', alt: 'Vijf ondernemers rond een statafel' },
          { src: 'utrecht-2025-07-b.jpg', alt: 'Drie ondernemers in gesprek bij de bar' },
        ],
      },
      {
        type: 'text',
        heading: 'Geen programma, wel de juiste mensen.',
        paragraphs: [
          'Midden in de zomer geen sprekers en geen slides. Van één tot zes een open middag met maximaal dertig ondernemers, drankjes en hapjes inbegrepen.',
          'Ook ondernemers van buiten de club waren welkom. Zo leert de groep in één middag nieuwe mensen kennen die erbij passen.',
        ],
      },
      {
        type: 'split',
        photo: { src: 'utrecht-2025-07-e.jpg', alt: 'Een deel van de groep loopt door het centrum van Utrecht' },
        heading: 'Daarna de stad in.',
        paragraphs: [
          'Iedereen was goed aan de babbel, en er zijn nieuwe, toffe connecties gelegd. Toen de borrel afliep, liep een deel van de groep door naar het centrum.',
        ],
      },
      {
        type: 'wide',
        photo: { src: 'utrecht-2025-07-d.jpg', alt: 'De groep aan een lange tafel in een restaurant' },
        caption: 'De avond eindigde aan een lange tafel met gedeelde gerechten.',
      },
    ],
  },

  'liemes-2025': {
    headline: 'Borrel tussen zeven wereldkeukens.',
    intro: 'Op 20 september 2025 hadden we een eigen hoek in LIEMES Food District in Utrecht, voor de tweede open netwerkborrel van het jaar.',
    hero: 'liemes-2025-a.jpg',
    blocks: [
      {
        type: 'duo',
        photos: [
          { src: 'liemes-2025-b.jpg', alt: 'De groep rond een statafel bij de bar' },
          { src: 'liemes-2025-e.jpg', alt: 'Vijf ondernemers in gesprek bij een van de keukens' },
        ],
      },
      {
        type: 'text',
        heading: 'Na het succes van juli nog een keer.',
        paragraphs: [
          'Dezelfde opzet als in de zomer: geen programma, wel een open bar, borrelbites en een middag de tijd. Leden en hun introducés, van één uur tot het donker werd.',
          'Wie honger kreeg, had na afloop de keuze uit zeven wereldkeukens.',
        ],
      },
      {
        type: 'split',
        photo: { src: 'liemes-2025-d.jpg', alt: 'Drie ondernemers in gesprek aan tafel' },
        heading: 'Een boek mee naar huis.',
        paragraphs: [
          'De boeken van Alex Hormozi die we met de groep hadden besteld, werden hier uitgedeeld. Genoeg stof voor de weken erna.',
        ],
      },
      {
        type: 'wide',
        photo: { src: 'liemes-2025-c.jpg', alt: 'LIEMES Food District bij het vallen van de avond' },
        caption: 'LIEMES Food District, aan het eind van de middag.',
      },
    ],
  },

  'leeffabriek-2026': {
    approved: true,
    headline: "New Year's Meetup in een oude steenfabriek.",
    intro: 'Op 31 januari 2026 openden we het jaar in De LEEFFabriek in Arnhem: een steenfabriek uit 1928, midden in natuurgebied Meinerswijk.',
    hero: 'leeffabriek-2026-a.jpg',
    blocks: [
      {
        type: 'duo',
        photos: [
          { src: 'leeffabriek-2026-fabriek2.jpg', alt: 'De hoge hal met houten plafond en boogramen op het water' },
          { src: 'leeffabriek-2026-sfeer1.jpg', alt: 'Ondernemers begroeten elkaar lachend onder het gewelf' },
        ],
      },
      {
        type: 'text',
        heading: 'Eerst tien minuten lopen.',
        paragraphs: [
          'Je zet de auto neer en loopt het laatste stuk door de uiterwaarden, want Meinerswijk is autovrij. Met een beetje geluk kom je onderweg de wilde paarden tegen. En dan staat daar ineens die oude steenfabriek, met zijn schoorsteen en dat lange lage dak.',
          'Hier werden vanaf 1928 bakstenen gebakken, tot de fabriek in 1982 dichtging. Daarna stond het gebouw tientallen jaren leeg. Het is jarenlang gerestaureerd en pas in 2025 weer opengegaan. Wij waren er nog geen jaar later.',
        ],
      },
      {
        type: 'duo',
        photos: [
          { src: 'leeffabriek-2026-loc-lucht.jpg', alt: 'De steenfabriek met schoorsteen vanuit de lucht, tussen het water en het groen van Meinerswijk' },
          { src: 'leeffabriek-2026-loc-gevel.jpg', alt: 'De gevel van de oude steenfabriek met houten spanten in de avondzon' },
        ],
      },
      {
        type: 'split',
        photo: { src: 'leeffabriek-2026-loc-binnenplaats1.jpg', alt: 'De binnenplaats van de LEEFFabriek met statafels tussen de oude ovens' },
        heading: 'Tussen de oude ovens.',
        paragraphs: [
          'Binnen loop je over de binnenplaats langs de oude ovens. De muren zijn van ruwe rode baksteen, op sommige plekken nog zwart van het vuur, en door het glazen dak valt het daglicht naar binnen.',
          'Wij stonden die middag in de zaal met de boogramen, met de statafels voor het raam en uitzicht op het water.',
        ],
      },
      {
        type: 'split',
        flip: true,
        photo: { src: 'leeffabriek-2026-sessie3.jpg', alt: 'Ondernemers in gesprek met de boogramen op de achtergrond' },
        heading: 'Inzoomen, uitzoomen, de diepte in.',
        paragraphs: [
          'Deze middag draaide niet om tools of trucs, maar om de ondernemer zelf. We gingen aan de slag met vragen. Eerst inzoomen: wat speelt er nu in je bedrijf? Dan uitzoomen: waar gaat het eigenlijk naartoe? En steeds een laag dieper. Wat werkt er, en wat werkt er niet?',
          'Dat geeft heel andere gesprekken dan een rondje omzetcijfers. Je hoort van iemand waar hij echt mee zit, en je merkt dat jij daar vorig jaar zelf stond. Of andersom.',
        ],
      },
      {
        type: 'duo',
        photos: [
          { src: 'leeffabriek-2026-loc-binnenplaats2.jpg', alt: 'De binnenplaats met bakstenen pilaren en de trap naar boven' },
          { src: 'leeffabriek-2026-loc-binnenplaats3.jpg', alt: 'Lange statafel op de binnenplaats onder het glazen dak' },
        ],
      },
      {
        type: 'text',
        heading: 'Weten wie er naast je staat.',
        paragraphs: [
          'Daar was het ons om te doen aan het begin van het jaar: dat je weet wie er in de groep zit, waar iedereen staat en wat je voor elkaar kunt betekenen. Wie eerlijk vertelt wat er niet loopt, krijgt iets terug van iemand die er zelf doorheen is gegaan.',
          'We sloten de middag af met Vanguard Future: waar de club in 2026 naartoe gaat.',
        ],
      },
      {
        type: 'split',
        photo: { src: 'leeffabriek-2026-sessie1.jpg', alt: 'Vanguard-notitieboeken, pennen en boeken op tafel' },
        heading: 'Voor iedereen een Vanguard-notitieboek.',
        paragraphs: [
          'Niemand ging met lege handen naar huis: iedereen kreeg een Club Vanguard-notitieboek en een pen mee. En voor de leden die erom hadden gevraagd lag $100M Money Models van Alex Hormozi klaar.',
        ],
      },
      {
        type: 'wide',
        photo: { src: 'leeffabriek-2026-fabriek1.jpg', alt: 'De groep aan statafels voor de boogramen met uitzicht op het water' },
      },
      {
        type: 'duo',
        photos: [
          { src: 'leeffabriek-2026-loc-ovenruimte.jpg', alt: 'Het lange ovengewelf met de stookgaten, gedekt voor het diner' },
          { src: 'leeffabriek-2026-sfeer2.jpg', alt: 'Diner bij kaarslicht onder het gewelf, met het boograam in de schemering' },
        ],
      },
      {
        type: 'text',
        heading: 'Dineren in de oude oven.',
        paragraphs: [
          'Het diner was in de oven zelf. Toen het buiten donker werd, schoven we aan in het lange gewelf waar vroeger de stenen werden gebakken, met de stookgaten nog boven ons hoofd.',
          'Kaarsen op tafel, drie gangen, en door het raam de lichtjes aan de overkant van het water.',
        ],
      },
    ],
  },

  'salentein-2026': {
    approved: true,
    headline: 'AI en leiderschap op een landgoed.',
    intro: 'Op 28 maart 2026 waren we te gast op het historische landgoed Salentein in Nijkerk, voor een sessie over AI en leiderschap met Jamor de Jong, een netwerkborrel en private dining.',
    hero: 'salentein-2026-hero.jpg',
    blocks: [
      {
        type: 'duo',
        photos: [
          { src: 'salentein-2026-loc1.jpg', alt: 'Het witte landhuis van Salentein met torentje, in de lentezon' },
          { src: 'salentein-2026-koffie.jpg', alt: 'Lachende deelnemers met koffie bij de ontvangst in de hal' },
        ],
      },
      {
        type: 'split',
        photo: { src: 'salentein-2026-speaker1.jpg', alt: 'Jamor de Jong tijdens zijn sessie over leiderschap' },
        heading: 'AI en leiderschap, met Jamor de Jong.',
        paragraphs: [
          'De special guest van de dag was Jamor de Jong. Hij nam de groep mee in AI en leiderschap: wat er verandert als je team met AI gaat werken, en wat dat van jou als ondernemer vraagt.',
          'Geen theorie van een podium, maar een sessie tussen ondernemers, met ruimte om door te vragen.',
        ],
      },
      {
        type: 'duo',
        photos: [
          { src: 'salentein-2026-zaal.jpg', alt: 'De groep luistert tijdens de sessie' },
          { src: 'salentein-2026-borrel.jpg', alt: 'Deelnemers in gesprek met een drankje in de zaal' },
        ],
      },
      {
        type: 'text',
        heading: 'Het landgoed.',
        paragraphs: [
          'Salentein is een wit landhuis met een torentje, hoge ramen, kroonluchters en stijlkamers. Een plek waar je vanzelf rustiger gaat praten en langer blijft hangen.',
          'Na de sessie liep de borrel door het hele huis: van de erkerkamer naar het Prentenkabinet en de keuken.',
        ],
      },
      {
        type: 'duo',
        photos: [
          { src: 'salentein-2026-keuken.jpg', alt: 'In gesprek rond de tafel in de keuken van het landgoed' },
          { src: 'salentein-2026-loc3.jpg', alt: 'De erkerkamer met kroonluchter en hoge ramen' },
        ],
      },
      {
        type: 'split',
        flip: true,
        photo: { src: 'salentein-2026-e.jpg', alt: 'Het diner wordt uitgeserveerd aan de lange tafel' },
        heading: 'Private dining.',
        paragraphs: [
          'Na de borrel bleven we met twaalf man eten. Eén lange tafel, een verrassingsmenu en gesprekken die doorgingen waar de middag ophield.',
        ],
      },
      {
        type: 'wide',
        photo: { src: 'salentein-2026-a.jpg', alt: 'De groep aan de lange tafel op landgoed Salentein' },
        caption: 'Aan tafel op landgoed Salentein, 28 maart 2026.',
      },
    ],
  },

  'faro-2026': {
    approved: true,
    headline: 'Een week bouwen in Portugal met 13 ondernemers.',
    intro: 'In mei 2026 zaten we een week met de club in een villa in de Algarve. Overdag bouwen met AI, ’s avonds met z’n allen aan één lange tafel.',
    hero: 'faro-2026-table.jpg',
    blocks: [
      {
        type: 'duo',
        photos: [
          { src: 'faro-2026-work1.jpg', alt: 'Vier leden werken aan een tafel vol laptops in de villa' },
          { src: 'faro-2026-house1.jpg', alt: 'Het terras van de villa van bovenaf: leden aan het werk onder de parasol naast het zwembad' },
        ],
      },
      {
        type: 'text',
        heading: 'Laptops open, schermen naar elkaar toe.',
        paragraphs: [
          'Dit was geen vakantie met af en toe een call. Elke dag stonden de laptops open: binnen aan de grote houten tafel, buiten onder de parasol naast het zwembad. Iedereen bouwde die week met AI aan iets voor zijn eigen bedrijf.',
          'En niemand deed dat alleen. Liep je vast, dan schoof er iemand aan die precies dat vorige maand had opgelost. Zag je bij een ander iets slims voorbijkomen, dan draaide het een uur later ook bij jou.',
        ],
      },
      {
        type: 'split',
        photo: { src: 'faro-2026-work2.jpg', alt: 'Vijf leden rond de werktafel, in gesprek over wat er op het scherm staat' },
        heading: 'Over elkaars schouder meekijken.',
        paragraphs: [
          'Dat is wat er gebeurt als je met ondernemers onder één dak zit. Je kijkt mee op het scherm van een ander, stelt de vraag die je online nooit zou stellen en krijgt antwoord van iemand die het zelf elke dag doet.',
          'Zo’n week levert meer op dan een maand in je eentje achter je bureau.',
        ],
      },
      {
        type: 'wide',
        photo: { src: 'faro-2026-terrace2.jpg', alt: 'Leden werken en overleggen op de loungebanken naast het zwembad' },
      },
      {
        type: 'duo',
        photos: [
          { src: 'faro-2026-villa3.jpg', alt: 'Het zwembad van de villa in de volle zon, met rieten parasols en ligbedden' },
          { src: 'faro-2026-villa2.jpg', alt: 'Ochtenduitzicht vanaf het balkon over de tuin, met de zee aan de horizon' },
        ],
      },
      {
        type: 'text',
        heading: 'Het huis.',
        paragraphs: [
          'Een witte villa met zwembad, jacuzzi, buitenkeuken en een terras waar je de hele dag kunt zitten. ’s Ochtends koffie op het balkon met de zee aan de horizon, daarna werken met je voeten bijna in het water. En zit je hoofd vol: tien meter lopen en je ligt erin.',
        ],
      },
      {
        type: 'split',
        flip: true,
        photo: { src: 'faro-2026-hike1.jpg', alt: 'De groep op een uitkijkpunt boven de kliffen en de zee' },
        heading: 'En dan de laptops dicht.',
        paragraphs: [
          'Halverwege de week gingen we erop uit. Over het kustpad langs okergele kliffen en rotsbogen boven zee, met de boot het water op, en voor wie durfde het wetsuit aan en de golven in.',
          'Juist daar, onderweg, komen de gesprekken die je aan een werktafel niet voert.',
        ],
      },
      {
        type: 'duo',
        photos: [
          { src: 'faro-2026-a.jpg', alt: 'De groep onderweg op het kustpad' },
          { src: 'faro-2026-b.jpg', alt: 'Een deel van de groep op de boot' },
        ],
      },
      {
        type: 'split',
        photo: { src: 'faro-2026-extra2.jpg', alt: 'Samen koken in de keuken van de villa' },
        heading: 'Samen koken, samen eten.',
        paragraphs: [
          '’s Avonds stond er altijd iemand in de keuken of bij de barbecue, en schoof iedereen aan onder de pergola. Aan die lange tafel onder de lampjes ging het door tot diep in de avond: over groei, over twijfels, over wat je eigenlijk wilt met je bedrijf.',
        ],
      },
      {
        type: 'wide',
        photo: { src: 'faro-2026-table2.jpg', alt: 'De groep aan de lange tafel onder de pergola, na het donker' },
      },
      {
        type: 'duo',
        photos: [
          { src: 'faro-2026-sunset.jpg', alt: 'Zonsondergang gezien vanaf de villa' },
          { src: 'faro-2026-villa1.jpg', alt: 'De witte villa met de tuin en de zee aan de horizon, vlak na zonsondergang' },
        ],
      },
      {
        type: 'text',
        heading: 'De volgende keer erbij?',
        paragraphs: [
          'Deze trip kwam er omdat leden erom vroegen. Ze stemden zelf over de bestemming, en na deze week wilde niemand meer terug naar alleen een middag per kwartaal.',
          'In mei 2027 gaan we weer met de club naar het buitenland. De plekken in het huis zijn beperkt.',
        ],
      },
    ],
  },
};

/** Lokaal (astro dev) zie je alles; in de live build alleen wat is goedgekeurd. */
export const terugblikken: Record<string, Terugblik> = import.meta.env.DEV
  ? alle
  : Object.fromEntries(Object.entries(alle).filter(([, tb]) => tb.approved));
