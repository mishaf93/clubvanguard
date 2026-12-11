/**
 * Live plekken uit de Vanguard-app (app.clubvanguard.com).
 * Leest het publieke eventadres van de app (dezelfde bron als de deellink
 * /e/<code>/) en vult elementen met data-live-event="<code>":
 *
 *   data-live-some="Nog {n} {plekken} vrij"   tekst zolang er plekken zijn
 *   data-live-full="Uitverkocht"              tekst als de app het event vol meldt
 *
 * Geeft de app geen aantal door (geen capaciteit ingesteld) of mislukt het
 * ophalen, dan blijft de vaste tekst uit de pagina staan.
 */
const ENDPOINT = 'https://api.clubvanguard.com/functions/v1/public-event';

interface PublicEvent {
  isFull?: boolean;
  spotsLeft?: number | null;
}

const cache = new Map<string, Promise<PublicEvent | null>>();

function load(code: string): Promise<PublicEvent | null> {
  let hit = cache.get(code);
  if (!hit) {
    hit = fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    })
      .then((r) => (r.ok ? (r.json() as Promise<PublicEvent>) : null))
      .catch(() => null);
    cache.set(code, hit);
  }
  return hit;
}

function apply(el: HTMLElement, ev: PublicEvent) {
  const n = ev.spotsLeft;
  const full = ev.isFull === true || n === 0;
  if (full) {
    const text = el.dataset.liveFull;
    if (text) el.textContent = text;
    el.classList.add('is-full');
  } else if (typeof n === 'number' && Number.isInteger(n) && n > 0) {
    const text = el.dataset.liveSome;
    if (text) {
      el.textContent = text.replace('{n}', String(n)).replace('{plekken}', n === 1 ? 'plek' : 'plekken');
    }
  } else {
    return;
  }
  el.hidden = false;
}

document.querySelectorAll<HTMLElement>('[data-live-event]').forEach((el) => {
  const code = el.dataset.liveEvent;
  if (!code) return;
  load(code).then((ev) => {
    if (ev) apply(el, ev);
  });
});
