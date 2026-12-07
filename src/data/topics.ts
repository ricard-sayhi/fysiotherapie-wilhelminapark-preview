import type { T, PhotoKey } from './site';
import type { RouteKey } from './i18n';

// Treatment pages. Source wording: the live site's own pages (manuele-therapie, zwangerfit,
// zwangerschapsklachten). CLIENT: a therapist reviews each page before launch.
export type Topic = {
  key: RouteKey;
  crumb: T;
  title: T;
  description: T;
  h1: T;
  lede: T;
  photo: PhotoKey;
  sections: { id?: string; h: T; p: T[]; list?: T[]; quote?: { text: T; by: string } }[];
  schedule?: boolean;
  related: { complaints?: string[]; routes?: RouteKey[] };
  who?: string[];
  external?: { href: string; label: T };
  cover?: boolean;
};

export const topics: Record<'manual' | 'needling' | 'pregnancy' | 'zwangerfit', Topic> = {
  manual: {
    key: 'manual',
    crumb: { nl: 'Manuele therapie', en: 'Manual therapy' },
    title: { nl: 'Manuele therapie Utrecht', en: 'Manual therapy in Utrecht' },
    description: {
      nl: 'Manuele therapie bij Fysiotherapie Wilhelminapark, Koningslaan 61 Utrecht: stijve, geblokkeerde gewrichten weer in beweging, door een geregistreerd manueel therapeut.',
      en: 'Manual therapy at Fysiotherapie Wilhelminapark, Koningslaan 61 Utrecht: stiff, locked joints moving again, by a registered manual therapist.',
    },
    h1: { nl: 'Manuele therapie in Utrecht', en: 'Manual therapy in Utrecht' },
    lede: {
      nl: 'Manuele therapie richt zich op klachten in het bewegingsapparaat, vaak in rug en nek. Geblokkeerde, stijve gewrichten brengen we met mobilisatie of manipulatie weer in beweging.',
      en: 'Manual therapy treats problems in the musculoskeletal system, often in the back and neck. We get locked, stiff joints moving again with mobilisation or manipulation.',
    },
    photo: 'behandelkamer-licht',
    sections: [
      {
        h: { nl: 'Hoe een behandeling gaat', en: 'How a treatment works' },
        p: [
          {
            nl: 'We analyseren hoe uw gewrichten bewegen en zoeken naar blokkades, vaak door houding of overbelasting.',
            en: 'We analyse how your joints move and look for restrictions, often caused by posture or overload.',
          },
          {
            nl: 'Een klik bij manipulatie is normaal, ook bij gezonde gewrichten.',
            en: 'A click during manipulation is normal, in healthy joints too.',
          },
        ],
      },
      {
        h: { nl: 'Belasting en belastbaarheid', en: 'Load and capacity' },
        p: [
          {
            nl: 'U leert oefeningen die gewrichten en spieren sterker maken, en inschatten wat uw lichaam aankan.',
            en: 'You learn exercises that strengthen joints and muscles, and to judge what your body can take.',
          },
        ],
      },
      {
        h: { nl: 'Kosten', en: 'Cost' },
        p: [
          {
            nl: 'Een behandeling manuele therapie kost € 60,00. Met een aanvullende verzekering wordt manuele therapie meestal rechtstreeks aan ons vergoed.',
            en: 'A manual therapy session costs € 60.00. With supplementary insurance it is usually paid to us directly by your insurer.',
          },
        ],
      },
    ],
    who: ['franka-van-der-louw'],
    related: { complaints: ['rugpijn', 'nekklachten', 'stijve-gewrichten', 'hoofdpijn', 'spit-lumbago'] },
  },
  needling: {
    key: 'needling',
    crumb: { nl: 'Dry needling', en: 'Dry needling' },
    title: { nl: 'Dry needling Utrecht', en: 'Dry needling in Utrecht' },
    description: {
      nl: 'Dry needling bij Fysiotherapie Wilhelminapark in Utrecht: wat het is, wanneer we het inzetten en wat u voelt.',
      en: 'Dry needling at Fysiotherapie Wilhelminapark in Utrecht: what it is, when we use it and what you feel.',
    },
    h1: { nl: 'Dry needling bij spierpijn', en: 'Dry needling for muscle pain' },
    lede: {
      nl: 'Met een dunne, steriele naald prikken we in een overgevoelig punt in de spier, een triggerpoint. Het doel is dat de spier ontspant, zodat u weer goed kunt bewegen en oefenen.',
      en: 'With a fine, sterile needle we treat a sensitive point in the muscle, a trigger point. The aim is for the muscle to relax, so you can move and exercise well again.',
    },
    photo: 'behandeling-schouder',
    sections: [
      {
        h: { nl: 'Wanneer we het inzetten', en: 'When we use it' },
        p: [
          {
            nl: 'Als een spier gespannen blijft ondanks oefenen, bijvoorbeeld bij nek- en schouderklachten. Altijd als deel van de behandeling.',
            en: 'When a muscle stays tight despite exercise, for example with neck and shoulder pain. Always as part of a treatment.',
          },
        ],
      },
      {
        h: { nl: 'Wat u voelt', en: 'What you feel' },
        p: [
          {
            nl: 'De prik voelt u nauwelijks; de spier trekt kort samen. Daarna kan hij een dag of twee stijf zijn.',
            en: 'You barely feel the needle; the muscle twitches briefly. It may feel stiff for a day or two.',
          },
        ],
      },
      {
        h: { nl: 'Kosten', en: 'Cost' },
        p: [
          {
            nl: 'Dry needling staat niet apart op onze tarievenlijst: het is deel van een gewone behandeling.',
            en: 'Dry needling is not a separate item on our rate list: it is part of a normal session.',
          },
        ],
      },
    ],
    who: ['fanny-rothstein', 'franka-van-der-louw'],
    related: { complaints: ['nekklachten', 'schouderklachten', 'hoofdpijn', 'tennisarm', 'rugpijn'] },
  },
  pregnancy: {
    key: 'pregnancy',
    crumb: { nl: 'Zwangerschap', en: 'Pregnancy' },
    title: { nl: 'Zwangerschapsklachten en diastase, Utrecht', en: 'Pregnancy pain and diastasis, physio in Utrecht' },
    description: {
      nl: 'Rug- en bekkenpijn tijdens en na de zwangerschap en diastase van de buikspieren: behandeling door Fanny Rothstein, Fysiotherapie Wilhelminapark Utrecht.',
      en: 'Back and pelvic pain during and after pregnancy, and separated abdominal muscles: treatment by Fanny Rothstein, Fysiotherapie Wilhelminapark Utrecht.',
    },
    h1: { nl: 'Fysiotherapie tijdens en na de zwangerschap', en: 'Physiotherapy during and after pregnancy' },
    lede: {
      nl: 'Door sterke hormonale veranderingen verandert uw houding tijdens en na de zwangerschap. Dat kan rug- of bekkenpijn geven bij lopen, lang zitten of staan, opstaan of omdraaien in bed.',
      en: 'Strong hormonal changes alter your posture during and after pregnancy. That can cause back or pelvic pain when walking, sitting or standing for long, getting up or turning over in bed.',
    },
    photo: 'bureau-fanny',
    sections: [
      {
        h: { nl: 'Hoe we werken', en: 'How we work' },
        p: [
          {
            nl: 'Na een uitgebreide intake en onderzoek maakt Fanny een behandelplan: individueel, of in een groepsles.',
            en: 'After a thorough intake and assessment Fanny makes a treatment plan: one-to-one, or in a group class.',
          },
        ],
        quote: {
          text: {
            nl: 'Ik leer zwangere vrouwen hoe ze met hun klachten om kunnen gaan in het dagelijks leven.',
            en: 'I teach pregnant women how to deal with their complaints in daily life.',
          },
          by: 'Fanny Rothstein',
        },
      },
      {
        id: 'diastase',
        h: { nl: 'Diastase van de buikspieren', en: 'Separated abdominal muscles (diastasis)' },
        p: [
          {
            nl: 'Rekt het peesblad tussen de rechte buikspieren uit, dan ontstaat er ruimte: een diastase. Meestal door de zwangerschap.',
            en: 'When the sheet of tendon between the straight abdominal muscles stretches, a gap opens: a diastasis. Usually through pregnancy.',
          },
          {
            nl: 'Voelt u tijdens of na de zwangerschap een gat tussen uw buikspieren? Dan onderzoeken we de ruimte en leren we u gericht oefenen.',
            en: 'Do you feel a gap between your abdominal muscles during or after pregnancy? We assess it and teach you targeted exercises.',
          },
        ],
      },
      {
        h: { nl: 'Spanning voor en na de bevalling', en: 'Tension before and after birth' },
        p: [
          {
            nl: 'Ook spanningsklachten voor of na de bevalling horen erbij. Fanny combineert fysieke training met ontspanning; ze volgde de opleiding mindfulness van YVLO.',
            en: 'Tension before or after the birth is part of it too. Fanny combines physical training with relaxation; she trained in mindfulness with YVLO.',
          },
        ],
      },
    ],
    who: ['fanny-rothstein'],
    related: { complaints: ['staartbeenpijn', 'rugpijn', 'heupklachten'], routes: ['zwangerfit'] },
  },
  zwangerfit: {
    key: 'zwangerfit',
    crumb: { nl: 'Zwanger-Fit', en: 'Zwanger-Fit' },
    title: { nl: 'Zwanger-Fit Utrecht: sporten in het Wilhelminapark', en: 'Zwanger-Fit: pregnancy exercise in Utrecht' },
    description: {
      nl: 'Zwanger-Fit: sporten tijdens de zwangerschap in het Wilhelminapark in Utrecht, gegeven door fysiotherapeut Fanny Rothstein. Dinsdag 19:00, vanaf 12 weken.',
      en: 'Zwanger-Fit: exercise during pregnancy in the Wilhelminapark in Utrecht, taught by physiotherapist Fanny Rothstein. Tuesdays 19:00, from 12 weeks.',
    },
    h1: { nl: 'Zwanger-Fit in het Wilhelminapark', en: 'Zwanger-Fit in the Wilhelminapark' },
    lede: {
      nl: 'Naast behandeling kunt u een zwangerschapscursus volgen. Fanny geeft Zwanger-Fit als sportgroep, buiten in het park, met begeleiding van een gespecialiseerd fysiotherapeut.',
      en: 'Alongside treatment you can take a pregnancy course. Fanny teaches Zwanger-Fit as an exercise group, outdoors in the park, led by a specialised physiotherapist.',
    },
    photo: 'wilhelminapark-vijver',
    cover: true,
    schedule: true,
    sections: [
      {
        h: { nl: 'Meer rond de zwangerschap', en: 'More around pregnancy' },
        p: [],
        list: [
          {
            nl: 'Theoriecursus vanaf 30 weken: bekkenbodem, lage rugklachten, puffen, hijgen en persen, en de fases van de bevalling. Met een partneravond.',
            en: 'Theory course from 30 weeks: pelvic floor, low back pain, breathing and pushing, and the stages of labour. With a partner evening.',
          },
          {
            nl: 'Mindfulness: fysieke training en ontspanning, zodat lichaam en geest fit zijn tijdens en na de zwangerschap.',
            en: 'Mindfulness: physical training and relaxation, so body and mind stay fit during and after pregnancy.',
          },
          {
            nl: 'Babymassage: met uw kind, eventueel samen met andere groepsgenoten.',
            en: 'Baby massage: with your baby, and with others from your group if you like.',
          },
        ],
      },
    ],
    who: ['fanny-rothstein'],
    related: { routes: ['pregnancy'] },
    external: { href: 'https://www.zwanger-fit.nl', label: { nl: 'Meld u aan via zwanger-fit.nl', en: 'Sign up at zwanger-fit.nl' } },
  },
};
