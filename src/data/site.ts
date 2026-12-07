// All practice facts and copy live here (brief rule A7: what the practice edits itself sits in a
// data file, not in components). Facts come from the live site (Dec 2026). Anything marked
// `assumed: true` or `// CLIENT:` is not confirmed and is listed in HANDOFF.md.

export type Lang = 'nl' | 'en';
export type T = Record<Lang, string>;

export const practice = {
  name: 'Fysiotherapie Wilhelminapark',
  url: 'https://fysiotherapiewilhelminapark.nl',
  street: 'Koningslaan 61',
  postcode: '3583 GN',
  city: 'Utrecht',
  district: 'Utrecht-Oost',
  geo: { lat: 52.0851, lng: 5.1404 }, // CLIENT: approximate, confirm from the Google Business Profile
  phone: '06 27 59 31 45',
  phoneHref: 'tel:+31627593145',
  email: 'info@fysiotherapiewilhelminapark.nl',
  // CLIENT: KvK number (legally required in the footer), AGB code, BTW if invoicing consumers.
  kvk: '',
  agb: '',
  // CLIENT: only set when the practice confirms WhatsApp on this number.
  whatsapp: '',
  // CLIENT: booking tool URL (Intramed, FysioManager, ...). Empty = book by phone, e-mail or call-back.
  bookingUrl: '',
  // CLIENT: form endpoint (Formspree/own server, EU). Empty = the form opens the e-mail program.
  formEndpoint: '',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/fysiotherapiewilhelminapark/' },
    { label: 'Facebook', href: 'https://www.facebook.com/Fysiotherapie-Wilhelminapark-586243398488305/' },
  ],
  osm: 'https://www.openstreetmap.org/search?query=Koningslaan%2061%2C%20Utrecht',
  gmaps: 'https://www.google.com/maps/search/?api=1&query=Fysiotherapie+Wilhelminapark+Koningslaan+61+Utrecht',
  years: 28, // "meer dan achtentwintig jaar" on the live homepage; CLIENT: confirm the founding year
};

/** Opening hours, ISO weekday (1 = Monday). Europe/Amsterdam. */
export const hours: { day: number; open: string; close: string }[] = [
  { day: 1, open: '08:00', close: '18:00' },
  { day: 2, open: '08:00', close: '18:00' },
  { day: 3, open: '08:00', close: '18:00' },
  { day: 4, open: '08:00', close: '21:00' },
  { day: 5, open: '08:00', close: '18:00' },
];

export const dayNames: Record<Lang, string[]> = {
  nl: ['', 'Maandag', 'Dinsdag', 'Woensdag', 'Donderdag', 'Vrijdag', 'Zaterdag', 'Zondag'],
  en: ['', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
};

export const rates: { label: T; price: string; note?: T }[] = [
  { label: { nl: 'Eerste consult: screening, intake en onderzoek', en: 'First consultation: screening, intake and assessment' }, price: '70,00' },
  { label: { nl: 'Eerste consult na verwijzing: intake en onderzoek', en: 'First consultation with a referral: intake and assessment' }, price: '70,00' },
  { label: { nl: 'Behandeling fysiotherapie', en: 'Physiotherapy session' }, price: '50,00' },
  { label: { nl: 'Behandeling manuele therapie', en: 'Manual therapy session' }, price: '60,00' },
  { label: { nl: 'Fysiotherapie aan huis', en: 'Physiotherapy at home' }, price: '70,00' },
  { label: { nl: 'Telefonische zitting', en: 'Telephone consultation' }, price: '19,50' },
  { label: { nl: 'Niet of te laat afgezegde afspraak', en: 'Missed or late-cancelled appointment' }, price: '50,00' },
];
export const ratesYear = 2026; // CLIENT: rates page last changed 7 Sept 2026; update each January

export type Person = {
  slug: string;
  name: string;
  first: string;
  role: T;
  photo: 'portret-fanny' | 'portret-franka';
  focus: T[];
  bio: T[];
  education: { year: string; what: string }[];
  registers: T[];
  linkedin?: string;
};

export const team: Person[] = [
  {
    slug: 'fanny-rothstein',
    name: 'Fanny Rothstein',
    first: 'Fanny',
    role: { nl: 'Fysiotherapeut, zwangerschap en bekken', en: 'Physiotherapist, pregnancy and pelvis' },
    photo: 'portret-fanny',
    focus: [
      { nl: 'Bekkenklachten', en: 'Pelvic complaints' },
      { nl: 'Klachten tijdens en na de zwangerschap', en: 'Complaints during and after pregnancy' },
      { nl: 'Diastase van de buikspieren', en: 'Abdominal muscle separation (diastasis)' },
      { nl: 'Dry needling', en: 'Dry needling' },
      { nl: 'Docent en medeoprichter Zwanger-Fit', en: 'Teacher and co-founder of Zwanger-Fit' },
    ],
    bio: [
      {
        nl: 'Fanny kwam in 2006 uit Frankrijk naar Nederland om fysiotherapie te studeren aan de Internationale Hogeschool Thim van der Laan.',
        en: 'Fanny came to the Netherlands from France in 2006 to study physiotherapy at the Thim van der Laan international university of applied sciences.',
      },
      {
        nl: 'Ze zoekt samen met u uit waar de klacht vandaan komt, maakt daar een behandelplan bij en stuurt tussendoor bij. Veel klachten hangen samen met hoe iemand leeft; dat neemt ze mee in de behandeling.',
        en: 'She works out with you where the complaint comes from, builds a treatment plan on it and adjusts it along the way. Many complaints are linked to how someone lives, and she takes that into the treatment.',
      },
      {
        nl: 'Ze is gespecialiseerd in het begeleiden van zwangere vrouwen: “Ik leer ze hoe ze met hun klachten om kunnen gaan in het dagelijks leven.”',
        en: 'She specialises in working with pregnant women: “I teach them how to deal with their complaints in daily life.”',
      },
    ],
    education: [
      { year: '2009-2012', what: 'Fysiotherapie, Internationale Hogeschool Thim van der Laan' },
      { year: '2014', what: 'YVLO ZwangerFit®, BevalFit en MamaFit' },
      { year: '2016', what: 'YVLO Mindfulness' },
      { year: '2018', what: 'Diastase' },
      { year: '2019', what: 'Bekkenklachten, Cecile Röst' },
      { year: '2020', what: 'Dry needling' },
      { year: '', what: 'YVLO Babymassage' },
    ],
    registers: [
      { nl: 'BIG-geregistreerd', en: 'BIG registered' },
      { nl: 'Centraal Kwaliteitsregister (CKR)', en: 'Central Quality Register (CKR)' },
    ],
    linkedin: 'https://nl.linkedin.com/in/fanny-rothstein-605258133',
  },
  {
    slug: 'franka-van-der-louw',
    name: 'Franka van der Louw',
    first: 'Franka',
    role: { nl: 'Fysiotherapeut en manueel therapeut', en: 'Physiotherapist and manual therapist' },
    photo: 'portret-franka',
    focus: [
      { nl: 'Manuele therapie', en: 'Manual therapy' },
      { nl: 'Rug- en nekklachten', en: 'Back and neck complaints' },
      { nl: 'Sportblessures', en: 'Sports injuries' },
      { nl: 'Dry needling', en: 'Dry needling' },
    ],
    bio: [
      {
        nl: 'Franka werkt sinds 2018 als fysiotherapeut en rondde in 2022 de master Manuele Therapie af aan SOMT University of Physiotherapy.',
        en: 'Franka has worked as a physiotherapist since 2018 and completed the Master in Manual Therapy at SOMT University of Physiotherapy in 2022.',
      },
      {
        nl: 'Haar aanpak is persoonlijk, no-nonsense en gericht op wat u weer wilt kunnen: werken, tillen, sporten. Samen kijkt u naar een plan dat past bij hoe u leeft.',
        en: 'Her approach is personal, no-nonsense and aimed at what you want to be able to do again: work, lift, play sport. Together you look for a plan that fits how you live.',
      },
      {
        nl: 'Zelf doet ze aan krachttraining (CrossFit) en in de winter skiet ze het liefst.',
        en: 'She does strength training (CrossFit) herself and, in winter, skis whenever she can.',
      },
    ],
    education: [
      { year: '2014-2018', what: 'Fysiotherapie (hbo), Thim van der Laan' },
      { year: '2019-2022', what: 'Master Manuele Therapie, SOMT University of Physiotherapy' },
      { year: '', what: 'Dry needling, Domburg' },
    ],
    registers: [
      { nl: 'BIG-geregistreerd', en: 'BIG registered' },
      { nl: 'Kwaliteitsregister KNGF / NVMT', en: 'KNGF / NVMT quality register' },
    ],
    linkedin: 'https://www.linkedin.com/in/franka-van-der-louw-b3247510a/',
  },
];

export type PhotoKey =
  | 'raam-koningslaan' | 'gevel-koningslaan' | 'gevel-koningslaan-2' | 'behandelkamer-licht'
  | 'behandeling-schouder' | 'behandeling-nek' | 'behandeling-arm' | 'bureau-fanny' | 'bureau-franka'
  | 'kamer-leeg' | 'kamer-tafel' | 'kamer-breed' | 'team-samen' | 'portret-franka' | 'portret-fanny'
  | 'team-kamer' | 'team-raamzijde' | 'wilhelminapark-vijver';

/**
 * Complaint pages. CLIENT: every text below must be read and signed off by Fanny or Franka before
 * launch (brief: medical content names the professional who reviewed it). Set `reviewedBy`.
 */
export type Complaint = {
  slug: T;
  name: T;
  title: T;
  intro: T;
  what: T[];
  gp: T;
  photo: PhotoKey;
  treatments: ('manual' | 'needling' | 'taping' | 'pregnancy')[];
  reviewedBy?: string;
};

export const complaints: Complaint[] = [
  {
    slug: { nl: 'rugpijn', en: 'back-pain' },
    name: { nl: 'Rugpijn', en: 'Back pain' },
    title: { nl: 'Fysiotherapie bij rugpijn', en: 'Physiotherapy for back pain' },
    intro: {
      nl: 'Lage rugpijn komt vaak door een verkeerde houding of een plotselinge overbelasting. We zoeken uit wat uw rug niet meer verdraagt en bouwen dat weer op.',
      en: 'Low back pain often comes from posture or a sudden overload. We find out what your back no longer tolerates and build that capacity back up.',
    },
    what: [
      { nl: 'Onderzoek van bewegen, houding en belasting in uw werk en sport.', en: 'Assessment of movement, posture and the load of your work and sport.' },
      { nl: 'Manuele therapie als een gewricht in de rug geblokkeerd zit.', en: 'Manual therapy when a joint in the spine is locked.' },
      { nl: 'Oefeningen voor thuis om de rug sterker en soepeler te maken.', en: 'Exercises at home to make the back stronger and more supple.' },
    ],
    gp: {
      nl: 'Ga eerst naar de huisarts bij pijn na een val, koorts, uitstralende pijn met krachtverlies of gevoelloosheid in een been, of moeite met plassen.',
      en: 'See your GP first with pain after a fall, fever, pain down a leg with weakness or numbness, or trouble passing urine.',
    },
    photo: 'behandeling-nek',
    treatments: ['manual', 'needling'],
  },
  {
    slug: { nl: 'nekklachten', en: 'neck-pain' },
    name: { nl: 'Nekklachten', en: 'Neck pain' },
    title: { nl: 'Fysiotherapie bij nekklachten', en: 'Physiotherapy for neck pain' },
    intro: {
      nl: 'Een stijve of pijnlijke nek, soms met hoofdpijn of uitstraling naar de schouder. Vaak speelt lang zitten of spanning mee.',
      en: 'A stiff or painful neck, sometimes with headache or pain into the shoulder. Long hours at a desk or tension often play a part.',
    },
    what: [
      { nl: 'Onderzoek van de beweeglijkheid van nek en bovenrug.', en: 'Assessment of how the neck and upper back move.' },
      { nl: 'Mobilisatie of manipulatie om stijve gewrichten weer te laten bewegen.', en: 'Mobilisation or manipulation to get stiff joints moving again.' },
      { nl: 'Advies over werkplek en houding, en oefeningen die u thuis doet.', en: 'Advice on your desk set-up and posture, and exercises to do at home.' },
    ],
    gp: {
      nl: 'Ga eerst naar de huisarts na een ongeval met de nek, bij hevige hoofdpijn die anders is dan anders, of bij uitval in arm of hand.',
      en: 'See your GP first after an accident involving the neck, with a severe headache unlike your usual ones, or with weakness in an arm or hand.',
    },
    photo: 'behandeling-nek',
    treatments: ['manual', 'needling'],
  },
  {
    slug: { nl: 'schouderklachten', en: 'shoulder-pain' },
    name: { nl: 'Schouderklachten', en: 'Shoulder pain' },
    title: { nl: 'Fysiotherapie bij schouderklachten', en: 'Physiotherapy for shoulder pain' },
    intro: {
      nl: 'Pijn bij het optillen van de arm, bij slapen op die kant of bij sporten. We kijken welke structuur de klacht geeft en hoe de schouder samenwerkt met nek en rug.',
      en: 'Pain when lifting the arm, lying on that side or doing sport. We look at which structure causes it and how the shoulder works with the neck and back.',
    },
    what: [
      { nl: 'Onderzoek van kracht en beweeglijkheid van schouder en schouderblad.', en: 'Assessment of strength and movement of the shoulder and shoulder blade.' },
      { nl: 'Oefentherapie om de schouder weer belastbaar te maken.', en: 'Exercise therapy to make the shoulder able to take load again.' },
      { nl: 'Waar het helpt dry needling of medical taping.', en: 'Dry needling or medical taping where it helps.' },
    ],
    gp: {
      nl: 'Ga eerst naar de huisarts na een val op de schouder met veel krachtverlies, of bij pijn in de schouder samen met benauwdheid.',
      en: 'See your GP first after a fall on the shoulder with marked loss of strength, or with shoulder pain together with shortness of breath.',
    },
    photo: 'behandeling-schouder',
    treatments: ['needling', 'taping'],
  },
  {
    slug: { nl: 'frozen-shoulder', en: 'frozen-shoulder' },
    name: { nl: 'Frozen shoulder', en: 'Frozen shoulder' },
    title: { nl: 'Behandeling van een frozen shoulder', en: 'Treatment for a frozen shoulder' },
    intro: {
      nl: 'Bij een frozen shoulder wordt de schouder pijnlijk en steeds stijver, vaak over maanden. Behandeling richt zich op pijn, beweging en wat u in de tussentijd kunt blijven doen.',
      en: 'With a frozen shoulder the joint becomes painful and steadily stiffer, often over months. Treatment targets pain, movement and what you can keep doing meanwhile.',
    },
    what: [
      { nl: 'Uitleg over het verloop, zodat u weet wat u kunt verwachten.', en: 'An explanation of how it usually progresses, so you know what to expect.' },
      { nl: 'Doseren: bewegen binnen wat de schouder in deze fase verdraagt.', en: 'Pacing: moving within what the shoulder tolerates at this stage.' },
      { nl: 'Oefeningen om beweeglijkheid terug te winnen zodra dat kan.', en: 'Exercises to win back range of movement as soon as it can.' },
    ],
    gp: {
      nl: 'Ga eerst naar de huisarts als u niet slaapt van de pijn en pijnstilling niet helpt.',
      en: 'See your GP first if the pain keeps you from sleeping and painkillers do not help.',
    },
    photo: 'behandeling-arm',
    treatments: ['manual'],
  },
  {
    slug: { nl: 'knieklachten', en: 'knee-pain' },
    name: { nl: 'Knieklachten', en: 'Knee pain' },
    title: { nl: 'Fysiotherapie bij knieklachten', en: 'Physiotherapy for knee pain' },
    intro: {
      nl: 'Pijn bij traplopen, hurken of hardlopen, of een knie die opzet na sport. We zoeken de oorzaak in de knie zelf en in heup en voet.',
      en: 'Pain on stairs, when squatting or running, or a knee that swells after sport. We look for the cause in the knee itself and in the hip and foot.',
    },
    what: [
      { nl: 'Onderzoek van stabiliteit, kracht en looppatroon.', en: 'Assessment of stability, strength and how you walk.' },
      { nl: 'Een opbouwschema om terug te keren naar sport of werk.', en: 'A graded plan to return to sport or work.' },
      { nl: 'Medical taping als steun in de eerste fase.', en: 'Medical taping as support in the first phase.' },
    ],
    gp: {
      nl: 'Ga eerst naar de huisarts als de knie na een draaiing direct dik wordt, op slot schiet, of als u er niet op kunt staan.',
      en: 'See your GP first if the knee swells straight after a twist, locks, or cannot take your weight.',
    },
    photo: 'kamer-tafel',
    treatments: ['taping'],
  },
  {
    slug: { nl: 'heupklachten', en: 'hip-pain' },
    name: { nl: 'Heupklachten', en: 'Hip pain' },
    title: { nl: 'Fysiotherapie bij heupklachten', en: 'Physiotherapy for hip pain' },
    intro: {
      nl: 'Pijn in de lies of aan de zijkant van de heup, stijfheid na zitten of pijn bij lopen. We kijken naar de heup in samenhang met rug en bekken.',
      en: 'Pain in the groin or on the side of the hip, stiffness after sitting or pain when walking. We look at the hip together with the back and pelvis.',
    },
    what: [
      { nl: 'Onderzoek van beweeglijkheid, kracht en belasting.', en: 'Assessment of movement, strength and load.' },
      { nl: 'Gerichte oefeningen voor de spieren rond de heup.', en: 'Targeted exercises for the muscles around the hip.' },
      { nl: 'Advies om dagelijkse activiteiten anders te doseren.', en: 'Advice on pacing daily activities differently.' },
    ],
    gp: {
      nl: 'Ga eerst naar de huisarts na een val waarbij u niet meer kunt steunen, of bij heuppijn met koorts.',
      en: 'See your GP first after a fall where you can no longer bear weight, or with hip pain and fever.',
    },
    photo: 'kamer-breed',
    treatments: ['manual'],
  },
  {
    slug: { nl: 'spit-lumbago', en: 'lumbago' },
    name: { nl: 'Spit en lumbago', en: 'Acute low back pain (lumbago)' },
    title: { nl: 'Fysiotherapie bij spit', en: 'Physiotherapy for lumbago' },
    intro: {
      nl: 'Spit schiet er plotseling in: bukken of tillen, en de onderrug zit vast. Het klinkt dramatisch, maar het herstelt meestal goed met de juiste begeleiding.',
      en: 'Lumbago strikes suddenly: you bend or lift and the low back locks. It feels dramatic, but it usually recovers well with the right guidance.',
    },
    what: [
      { nl: 'Snel een afspraak: u kunt zonder verwijzing komen.', en: 'A quick appointment: you can come without a referral.' },
      { nl: 'Uitleg over wat u nu wel en niet moet doen.', en: 'Clear advice on what to do and avoid right now.' },
      { nl: 'Manuele therapie en oefeningen om de rug weer los te krijgen.', en: 'Manual therapy and exercises to free up the back again.' },
    ],
    gp: {
      nl: 'Ga eerst naar de huisarts bij gevoelloosheid rond het zitvlak, moeite met plassen of krachtverlies in een been.',
      en: 'See your GP first with numbness around the buttocks or groin, trouble passing urine or weakness in a leg.',
    },
    photo: 'behandelkamer-licht',
    treatments: ['manual'],
  },
  {
    slug: { nl: 'nieuwe-knie-of-heup', en: 'knee-or-hip-replacement' },
    name: { nl: 'Nieuwe knie of heup', en: 'Knee or hip replacement' },
    title: { nl: 'Revalidatie na een nieuwe knie of heup', en: 'Rehabilitation after a knee or hip replacement' },
    intro: {
      nl: 'Na een totale knie- of heupprothese (TKP of THP) bouwt u stap voor stap kracht en vertrouwen op. We sluiten aan op de afspraken van het ziekenhuis.',
      en: 'After a total knee or hip replacement you rebuild strength and confidence step by step. We follow on from the hospital’s instructions.',
    },
    what: [
      { nl: 'Oefenen met lopen, traplopen en opstaan.', en: 'Practising walking, stairs and standing up.' },
      { nl: 'Krachttraining die meegroeit met uw herstel.', en: 'Strength training that grows with your recovery.' },
      { nl: 'Als naar de praktijk komen nog niet lukt: fysiotherapie aan huis.', en: 'If you cannot come to the practice yet: physiotherapy at home.' },
    ],
    gp: {
      nl: 'Neem contact op met het ziekenhuis bij koorts, een rode, warme wond of een dik, pijnlijk onderbeen.',
      en: 'Contact the hospital with fever, a red and warm wound, or a swollen, painful lower leg.',
    },
    photo: 'kamer-leeg',
    treatments: [],
  },
  {
    slug: { nl: 'stijve-gewrichten', en: 'stiff-joints' },
    name: { nl: 'Stijve gewrichten', en: 'Stiff joints' },
    title: { nl: 'Manuele therapie bij stijve gewrichten', en: 'Manual therapy for stiff joints' },
    intro: {
      nl: 'Geblokkeerde, stijve gewrichten brengen we met mobilisatie of manipulatie weer in beweging. U kunt daarbij een klik horen; ook bij gezonde gewrichten gebeurt dat.',
      en: 'We get locked, stiff joints moving again with mobilisation or manipulation. You may hear a click; that happens in healthy joints too.',
    },
    what: [
      { nl: 'Een analyse van hoe het gewricht beweegt.', en: 'An analysis of how the joint moves.' },
      { nl: 'Mobilisatie of manipulatie door een manueel therapeut.', en: 'Mobilisation or manipulation by a manual therapist.' },
      { nl: 'Oefeningen om de beweging vast te houden.', en: 'Exercises to keep the movement you regained.' },
    ],
    gp: {
      nl: 'Ga eerst naar de huisarts bij een gewricht dat rood, warm en dik is.',
      en: 'See your GP first with a joint that is red, warm and swollen.',
    },
    photo: 'behandeling-arm',
    treatments: ['manual'],
  },
  {
    slug: { nl: 'staartbeenpijn', en: 'tailbone-pain' },
    name: { nl: 'Staartbeenpijn (coccygodynie)', en: 'Tailbone pain (coccydynia)' },
    title: { nl: 'Fysiotherapie bij staartbeenpijn', en: 'Physiotherapy for tailbone pain' },
    intro: {
      nl: 'Pijn op het staartbeen, vooral bij zitten of opstaan, na een val of na een bevalling. Het bekken en de bekkenbodem spelen vaak mee.',
      en: 'Pain at the tailbone, mainly when sitting or standing up, after a fall or after giving birth. The pelvis and pelvic floor often play a part.',
    },
    what: [
      { nl: 'Onderzoek van bekken, onderrug en zithouding.', en: 'Assessment of the pelvis, low back and how you sit.' },
      { nl: 'Advies om zitten te ontlasten.', en: 'Advice to take load off sitting.' },
      { nl: 'Behandeling en oefeningen voor bekken en bekkenbodem.', en: 'Treatment and exercises for the pelvis and pelvic floor.' },
    ],
    gp: {
      nl: 'Ga eerst naar de huisarts bij pijn zonder duidelijke oorzaak die langer dan enkele weken toeneemt.',
      en: 'See your GP first with pain that has no clear cause and keeps getting worse for more than a few weeks.',
    },
    photo: 'bureau-fanny',
    treatments: ['pregnancy'],
  },
  {
    slug: { nl: 'draaiduizeligheid', en: 'positional-vertigo' },
    name: { nl: 'Draaiduizeligheid (BPPD)', en: 'Positional vertigo (BPPV)' },
    title: { nl: 'Behandeling van draaiduizeligheid (BPPD)', en: 'Treatment for positional vertigo (BPPV)' },
    intro: {
      nl: 'Bij BPPD draait de kamer even als u omdraait in bed, opkijkt of bukt. Kleine kristallen in het evenwichtsorgaan liggen dan verkeerd; met een reeks houdingen zijn ze vaak terug te brengen.',
      en: 'With BPPV the room spins briefly when you turn over in bed, look up or bend down. Small crystals in the balance organ have moved; a series of head positions can often move them back.',
    },
    what: [
      { nl: 'Testen in welk deel van het evenwichtsorgaan het probleem zit.', en: 'Tests to find which part of the balance organ is involved.' },
      { nl: 'Een herpositioneringsmanoeuvre in de praktijk.', en: 'A repositioning manoeuvre at the practice.' },
      { nl: 'Uitleg over wat u de dagen erna doet.', en: 'Advice for the days after.' },
    ],
    gp: {
      nl: 'Bel direct de huisarts of 112 bij duizeligheid met scheve mond, moeite met praten, dubbelzien of krachtverlies.',
      en: 'Call your GP or 112 straight away with dizziness plus a drooping face, trouble speaking, double vision or weakness.',
    },
    photo: 'kamer-tafel',
    treatments: [],
  },
  {
    slug: { nl: 'hoofdpijn', en: 'headache' },
    name: { nl: 'Hoofdpijn', en: 'Headache' },
    title: { nl: 'Fysiotherapie bij hoofdpijn', en: 'Physiotherapy for headache' },
    intro: {
      nl: 'Spanningshoofdpijn en hoofdpijn die uit de nek komt reageren vaak goed op behandeling van nek en schouders en op meer afwisseling in houding.',
      en: 'Tension headache and headache that comes from the neck often respond well to treating the neck and shoulders and to more variety in posture.',
    },
    what: [
      { nl: 'Onderzoek of de nek een rol speelt.', en: 'Assessment of whether the neck plays a part.' },
      { nl: 'Manuele therapie of dry needling voor nek- en schouderspieren.', en: 'Manual therapy or dry needling for the neck and shoulder muscles.' },
      { nl: 'Oefeningen en advies voor werkplek en ontspanning.', en: 'Exercises and advice on your desk set-up and relaxation.' },
    ],
    gp: {
      nl: 'Ga direct naar de huisarts bij plotselinge, zeer hevige hoofdpijn, of hoofdpijn met koorts en een stijve nek.',
      en: 'See your GP straight away with sudden, very severe headache, or headache with fever and a stiff neck.',
    },
    photo: 'bureau-franka',
    treatments: ['manual', 'needling'],
  },
  {
    slug: { nl: 'sportblessures', en: 'sports-injuries' },
    name: { nl: 'Sportblessures en enkelverstuiking', en: 'Sports injuries and sprained ankles' },
    title: { nl: 'Fysiotherapie bij sportblessures', en: 'Physiotherapy for sports injuries' },
    intro: {
      nl: 'Een verstuikte enkel, een verrekte spier of een blessure die steeds terugkomt. Het doel is terug naar uw sport, met minder kans dat het opnieuw gebeurt.',
      en: 'A sprained ankle, a pulled muscle or an injury that keeps coming back. The aim is to get you back to your sport, with less chance of it happening again.',
    },
    what: [
      { nl: 'Onderzoek van de blessure en van wat de sport vraagt.', en: 'Assessment of the injury and of what your sport demands.' },
      { nl: 'Een opbouwschema van belasting, met medical taping waar nodig.', en: 'A graded loading plan, with medical taping where needed.' },
      { nl: 'Sportspecifieke oefeningen voor de laatste stap terug.', en: 'Sport-specific exercises for the last step back.' },
    ],
    gp: {
      nl: 'Ga eerst naar de huisarts of de spoedpost als u na een verstuiking niet vier stappen kunt lopen of het bot drukpijnlijk is.',
      en: 'See your GP or the out-of-hours clinic if you cannot walk four steps after a sprain or the bone is tender to press.',
    },
    photo: 'behandeling-schouder',
    treatments: ['taping', 'needling'],
  },
  {
    slug: { nl: 'tennisarm', en: 'tennis-elbow' },
    name: { nl: 'Tennisarm', en: 'Tennis elbow' },
    title: { nl: 'Fysiotherapie bij een tennisarm', en: 'Physiotherapy for tennis elbow' },
    intro: {
      nl: 'Pijn aan de buitenkant van de elleboog bij grijpen, tillen of typen. U hoeft er niet voor te tennissen; het is een overbelasting van de pees.',
      en: 'Pain on the outside of the elbow when gripping, lifting or typing. You do not have to play tennis to get it: it is an overloaded tendon.',
    },
    what: [
      { nl: 'Uitzoeken welke bewegingen de pees overbelasten.', en: 'Finding out which movements overload the tendon.' },
      { nl: 'Een oefenprogramma dat de pees weer sterk maakt.', en: 'An exercise programme that makes the tendon strong again.' },
      { nl: 'Dry needling of taping als ondersteuning.', en: 'Dry needling or taping as support.' },
    ],
    gp: {
      nl: 'Ga eerst naar de huisarts na een val op de elleboog met zwelling of een vervormde arm.',
      en: 'See your GP first after a fall on the elbow with swelling or a misshapen arm.',
    },
    photo: 'behandeling-arm',
    treatments: ['needling', 'taping'],
  },
];

export const treatments = {
  manual: {
    name: { nl: 'Manuele therapie', en: 'Manual therapy' },
    route: 'manual',
  },
  needling: { name: { nl: 'Dry needling', en: 'Dry needling' }, route: 'needling' },
  taping: { name: { nl: 'Medical taping', en: 'Medical taping' }, route: 'complaints' },
  pregnancy: { name: { nl: 'Zwangerschap en bekken', en: 'Pregnancy and pelvis' }, route: 'pregnancy' },
} as const;

/** Zwanger-Fit times from the live site; CLIENT: confirm the current timetable each season. */
export const zwangerFit = {
  site: 'https://www.zwanger-fit.nl',
  classes: [
    { day: 2, time: '19:00', what: { nl: 'Zwanger-Fit, vanaf 12 weken zwangerschap', en: 'Zwanger-Fit, from 12 weeks pregnant' }, where: { nl: 'in het Wilhelminapark', en: 'in the Wilhelminapark' } },
    { day: 3, time: '09:00', what: { nl: 'Combi Mama-Fit, voor en na de bevalling', en: 'Combi Mama-Fit, before and after birth' }, where: { nl: 'in het Wilhelminapark', en: 'in the Wilhelminapark' } },
  ],
};

/** What each photograph shows (alt text). Person names follow the 2021/2025 portraits; CLIENT: confirm. */
export const photoAlt: Record<PhotoKey, T> = {
  'raam-koningslaan': { nl: 'Fanny Rothstein en Franka van der Louw in het open raam van de praktijk aan de Koningslaan', en: 'Fanny Rothstein and Franka van der Louw in the open window of the practice on the Koningslaan' },
  'gevel-koningslaan': { nl: 'De bakstenen gevel van Koningslaan 61 met de voordeur onder de boog', en: 'The brick front of Koningslaan 61 with the front door under the arch' },
  'gevel-koningslaan-2': { nl: 'Het pand aan de Koningslaan met fietsen voor de deur', en: 'The house on the Koningslaan with bicycles at the door' },
  'behandelkamer-licht': { nl: 'Franka behandelt een patiënt in de lichte behandelkamer, bloemen op tafel', en: 'Franka treating a patient in the bright treatment room, flowers on the table' },
  'behandeling-schouder': { nl: 'Franka behandelt de schouder van een patiënt op de behandelbank', en: 'Franka treating a patient’s shoulder on the treatment table' },
  'behandeling-nek': { nl: 'Fanny behandelt de nek van een patiënt in de zonnige behandelkamer', en: 'Fanny treating a patient’s neck in the sunlit treatment room' },
  'behandeling-arm': { nl: 'Fanny onderzoekt de arm van een patiënt die op de behandelbank ligt', en: 'Fanny assessing the arm of a patient lying on the treatment table' },
  'bureau-fanny': { nl: 'Fanny aan het glazen bureau met bloemen, de tuin achter het raam', en: 'Fanny at the glass desk with flowers, the garden behind the window' },
  'bureau-franka': { nl: 'Franka aan het bureau bij het open raam van de behandelkamer', en: 'Franka at the desk by the open window of the treatment room' },
  'kamer-leeg': { nl: 'De lege behandelkamer in het ochtendlicht, blauwe stoelen aan het bureau', en: 'The empty treatment room in morning light, blue chairs at the desk' },
  'kamer-tafel': { nl: 'Het bureau met bloemen en de deuren van de behandelkamer', en: 'The desk with flowers and the doors of the treatment room' },
  'kamer-breed': { nl: 'De ruime behandelkamer met visgraatvloer, behandelbank en hoge ramen naar de tuin', en: 'The spacious treatment room with herringbone floor, treatment table and tall windows onto the garden' },
  'team-samen': { nl: 'Fanny en Franka aan het bureau in de behandelkamer', en: 'Fanny and Franka at the desk in the treatment room' },
  'portret-franka': { nl: 'Franka van der Louw, fysiotherapeut en manueel therapeut', en: 'Franka van der Louw, physiotherapist and manual therapist' },
  'portret-fanny': { nl: 'Fanny Rothstein, fysiotherapeut', en: 'Fanny Rothstein, physiotherapist' },
  'team-kamer': { nl: 'Fanny en Franka in de behandelkamer', en: 'Fanny and Franka in the treatment room' },
  'team-raamzijde': { nl: 'Fanny en Franka bij het raam naar de tuin', en: 'Fanny and Franka by the window onto the garden' },
  'wilhelminapark-vijver': { nl: 'De vijver met fontein in het Wilhelminapark onder een kastanjeboom', en: 'The pond and fountain in the Wilhelminapark under a chestnut tree' },
};
