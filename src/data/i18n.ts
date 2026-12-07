import type { Lang, T } from './site';
import { complaints, team } from './site';

// One table for every page in both languages. The language switch maps a page to its twin
// (brief module 7: never dump a visitor on the homepage). Dutch paths keep the old WordPress
// slugs where they existed, so rankings survive (redirects for the rest: vercel.json).
export const routes = {
  home: { nl: '/', en: '/en/' },
  complaints: { nl: '/fysiotherapie/', en: '/en/physiotherapy/' },
  manual: { nl: '/manuele-therapie/', en: '/en/manual-therapy/' },
  needling: { nl: '/dry-needling/', en: '/en/dry-needling/' },
  pregnancy: { nl: '/zwangerschapsklachten/', en: '/en/pregnancy-care/' },
  zwangerfit: { nl: '/zwangerfit/', en: '/en/zwanger-fit/' },
  costs: { nl: '/kosten-fysiotherapie/', en: '/en/costs-and-insurance/' },
  team: { nl: '/team/', en: '/en/team/' },
  firstVisit: { nl: '/eerste-afspraak/', en: '/en/first-visit/' },
  referrers: { nl: '/verwijzers/', en: '/en/for-referrers/' },
  book: { nl: '/afspraak/', en: '/en/book/' },
  contact: { nl: '/contact/', en: '/en/contact/' },
  privacy: { nl: '/privacy/', en: '/en/privacy/' },
  procedure: { nl: '/klachtenregeling/', en: '/en/complaints-procedure/' },
} satisfies Record<string, T>;

export type RouteKey = keyof typeof routes;
export const r = (key: RouteKey, lang: Lang) => routes[key][lang];

export const complaintPath = (c: (typeof complaints)[number], lang: Lang) =>
  `${routes.complaints[lang]}${c.slug[lang]}/`;
export const personPath = (p: (typeof team)[number], lang: Lang) => `${routes.team[lang]}${p.slug}/`;

/** Twin of a path in the other language, for hreflang and the language switch. */
export function twin(path: string, to: Lang): string {
  const from: Lang = to === 'nl' ? 'en' : 'nl';
  for (const key of Object.keys(routes) as RouteKey[]) {
    if (routes[key][from] === path) return routes[key][to];
  }
  for (const c of complaints) if (complaintPath(c, from) === path) return complaintPath(c, to);
  for (const p of team) if (personPath(p, from) === path) return personPath(p, to);
  return routes.home[to];
}

export const ui = {
  skip: { nl: 'Naar de inhoud', en: 'Skip to content' },
  book: { nl: 'Maak een afspraak', en: 'Book an appointment' },
  call: { nl: 'Bel de praktijk', en: 'Call the practice' },
  menu: { nl: 'Menu', en: 'Menu' },
  close: { nl: 'Sluit menu', en: 'Close menu' },
  switchTo: { nl: 'English', en: 'Nederlands' },
  switchLabel: { nl: 'Deze pagina in het Engels', en: 'This page in Dutch' },
  nav: {
    complaints: { nl: 'Klachten', en: 'Complaints' },
    pregnancy: { nl: 'Zwangerschap', en: 'Pregnancy' },
    team: { nl: 'Therapeuten', en: 'Therapists' },
    costs: { nl: 'Kosten', en: 'Costs' },
    contact: { nl: 'Contact', en: 'Contact' },
  },
  breadcrumbHome: { nl: 'Home', en: 'Home' },
  hours: { nl: 'Openingstijden', en: 'Opening hours' },
  closed: { nl: 'Gesloten', en: 'Closed' },
  weekend: { nl: 'Zaterdag en zondag', en: 'Saturday and Sunday' },
  status: {
    openUntil: { nl: 'Nu open, tot {t}', en: 'Open now, until {t}' },
    opensToday: { nl: 'Vandaag open vanaf {t}', en: 'Open today from {t}' },
    opensOn: { nl: '{d} weer open vanaf {t}', en: 'Open again {d} from {t}' },
    tomorrow: { nl: 'Morgen', en: 'tomorrow' },
    lateThursday: { nl: 'Donderdag open tot 21:00', en: 'Thursday open until 21:00' },
  },
  footer: {
    practice: { nl: 'De praktijk', en: 'The practice' },
    care: { nl: 'Behandelingen', en: 'Treatments' },
    legal: { nl: 'Privacy', en: 'Privacy' },
    procedure: { nl: 'Klachtenregeling', en: 'Complaints procedure' },
    referrers: { nl: 'Voor verwijzers', en: 'For referrers' },
    firstVisit: { nl: 'Uw eerste afspraak', en: 'Your first visit' },
    credits: {
      nl: 'Parkfoto via Wikimedia Commons',
      en: 'Park photograph via Wikimedia Commons',
    },
  },
  phoneBar: { call: { nl: 'Bellen', en: 'Call' }, book: { nl: 'Afspraak maken', en: 'Book' } },
} as const;

export const fmtTime = (t: string, lang: Lang) => (lang === 'nl' ? t.replace(/^0/, '') : t.replace(/^0/, ''));
