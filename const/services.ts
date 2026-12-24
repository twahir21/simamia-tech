import { CLIENT_WORK } from "./clients";

/**
 * One page per service people search for, at /huduma/<slug>. Say only what we
 * have done or can show; no prices, delivery times or numbers we cannot prove.
 */
export interface Service {
  slug: string;
  /** Short name for links and breadcrumbs. */
  name: string;
  /** At most 60 characters with the company name, or Google cuts it. */
  title: string;
  /** At most 160 characters. */
  description: string;
  heading: string;
  intro: string;
  sections: { heading: string; text: string; points?: string[] }[];
  faqs: { q: string; a: string }[];
  /** Real work that proves the service. */
  work: typeof CLIENT_WORK;
  whatsapp: string;
}

const client = (name: string) => CLIENT_WORK.filter((w) => w.name === name);

const SIMAMIA_APP_WORK = {
  name: "Simamia App",
  description: "Bidhaa yetu wenyewe: mauzo, stoo, madeni na faida kwa wenye maduka, hata bila intaneti.",
  href: "https://simamia.co.tz",
  image: "/screens/simamia-tovuti.webp",
};

const COST_ANSWER =
  "Inategemea ukubwa wa kazi. Tuandikie WhatsApp unachohitaji, tutakuuliza maswali machache, kisha tutakupa makadirio kabla ya kuanza.";

export const SERVICES: Service[] = [
  {
    slug: "kutengeneza-tovuti",
    name: "Kutengeneza tovuti",
    title: "Kutengeneza Tovuti Tanzania",
    description:
      "Tunatengeneza tovuti za biashara, shule, kampuni na mashirika Tanzania. Tazama tovuti tulizojenga, kisha tuandikie WhatsApp.",
    heading: "Kutengeneza tovuti ya biashara, shule au shirika",
    intro:
      "Mteja anayekutafuta Google anataka kujua unafanya nini, uko wapi na atakupataje. Tunajenga tovuti inayojibu maswali hayo haraka, hasa kwenye simu.",
    sections: [
      {
        heading: "Tunazingatia nini",
        text: "Kila tovuti ni tofauti, lakini haya hatuyaachi:",
        points: [
          "Inasomeka vizuri kwenye simu na kwenye kompyuta.",
          "Maandishi ni mafupi na ya lugha ambayo wateja wako wanaielewa.",
          "Mteja anakupata kwa WhatsApp, simu au barua pepe kwa kubonyeza mara moja.",
          "Kila ukurasa una kichwa na maelezo yanayoisaidia Google kuuelewa.",
        ],
      },
      {
        heading: "Unachotakiwa kuwa nacho",
        text: "Anza na maelezo ya biashara yako, picha halisi na namba za mawasiliano. Kama una nembo, tuma pia. Kama bado hujui kurasa gani unahitaji, tutapanga pamoja.",
      },
    ],
    faqs: [
      { q: "Kutengeneza tovuti kunagharimu kiasi gani?", a: COST_ANSWER },
      {
        q: "Tovuti yangu itaonekana Google?",
        a: "Tunaijenga ili Google iweze kuisoma na kuielewa. Nafasi itakayopata inaamuliwa na Google, kwa hiyo hakuna anayeweza kukuahidi namba moja.",
      },
      {
        q: "Mmeshajenga tovuti za aina gani?",
        a: "Shule, muuzaji wa jumla wa vyakula, shirika la mazingira, kampuni ya ulinzi na mtandao wa wachezaji wa zamani. Baadhi unaweza kuzifungua hapo juu kwenye ukurasa huu.",
      },
    ],
    work: [
      ...client("Higher Career Academy"),
      ...client("MH General Suppliers"),
      ...client("ZOAFO"),
      ...client("HKB Protection & Management"),
    ],
    whatsapp: "Habari, nahitaji tovuti kwa ajili ya ",
  },
  {
    slug: "kutengeneza-app-ya-simu",
    name: "Kutengeneza app ya simu",
    title: "Kutengeneza App ya Simu Tanzania",
    description:
      "Tunatengeneza app za simu kwa Kiswahili, zinazoweza kufanya kazi hata bila intaneti. Sisi ndio watengenezaji wa Simamia App iliyopo Google Play.",
    heading: "Kutengeneza app ya simu kwa watumiaji wa Tanzania",
    intro:
      "Tunajua changamoto za app inayotumika kila siku dukani, kwa sababu tuna yetu: Simamia App, iliyopo Google Play. Uzoefu huohuo tunautumia kwenye app yako.",
    sections: [
      {
        heading: "Tunazingatia nini",
        text: "App nzuri ni ile ambayo mtu anaitumia bila kufundishwa:",
        points: [
          "Kiswahili rahisi, na Kiingereza ukihitaji.",
          "Skrini zenye kazi moja na kitufe kikuu kimoja.",
          "Rekodi zinazohifadhiwa kwenye simu kwanza, pale kazi inapofanyika bila mtandao.",
          "Seva, API na paneli ya usimamizi, si skrini za simu peke yake.",
        ],
      },
      {
        heading: "Anza na kazi moja muhimu",
        text: "Hatuanzi na orodha ndefu ya vipengele. Tunachagua kazi moja inayokusumbua zaidi, tunaijenga vizuri, kisha tunaongeza kulingana na wanachosema watumiaji.",
      },
    ],
    faqs: [
      { q: "Kutengeneza app kunagharimu kiasi gani?", a: COST_ANSWER },
      {
        q: "App inaweza kufanya kazi bila intaneti?",
        a: "Ndiyo, ikipangwa hivyo tangu mwanzo. Simamia App inahifadhi mauzo kwenye simu, kisha inayatuma kwenye seva mtandao ukirudi.",
      },
      {
        q: "Nahitaji app au tovuti?",
        a: "Kama watu wanataka tu kukufahamu na kuwasiliana nawe, tovuti inatosha. Kama wataitumia kila siku kurekodi au kufuatilia kitu, app inafaa zaidi.",
      },
    ],
    work: [SIMAMIA_APP_WORK, ...client("Nyumba Connect")],
    whatsapp: "Habari, nahitaji app ya simu kwa ajili ya ",
  },
  {
    slug: "mifumo-ya-biashara",
    name: "Mifumo ya biashara",
    title: "Mifumo ya Biashara Tanzania",
    description:
      "Tunajenga mifumo ya biashara ya kurekodi mauzo, stoo, madeni, mikataba na malipo, badala ya daftari. Kwa Kiswahili, kwa biashara za Tanzania.",
    heading: "Mfumo wa biashara unaoendana na kazi yako",
    intro:
      "Daftari likipotea, hesabu zinapotea nalo. Tunajenga mifumo inayotunza rekodi zako na kukuonyesha nani amelipa, nani anadaiwa na biashara inaendaje.",
    sections: [
      {
        heading: "Mfumo unaweza kusimamia nini",
        text: "Inategemea biashara yako. Haya ndiyo tunayoyafahamu zaidi:",
        points: [
          "Mauzo, stoo, matumizi na faida.",
          "Madeni ya wateja na malipo ya awamu.",
          "Mikataba, tarehe za malipo na waliochelewa.",
          "Wafanyakazi, kila mmoja na ruhusa zake.",
        ],
      },
      {
        heading: "Tumia uliopo, au tujenge mpya",
        text: "Kama una duka, huenda Simamia App inakutosha na huna haja ya mfumo mpya. Kama kazi yako ina utaratibu wake, tunajenga mfumo unaoufuata.",
      },
    ],
    faqs: [
      { q: "Mfumo wa biashara unagharimu kiasi gani?", a: COST_ANSWER },
      {
        q: "Nina duka. Nahitaji mfumo wangu mwenyewe?",
        a: "Mara nyingi hapana. Jaribu Simamia App kwanza kwenye simamia.co.tz. Tuandikie kama kuna jambo la kazi yako ambalo hailifanyi.",
      },
      {
        q: "Nitazungumza na nani wakati wa kazi?",
        a: "Moja kwa moja na mhandisi anayejenga mfumo wako.",
      },
    ],
    work: [SIMAMIA_APP_WORK, ...client("Nyumba Connect")],
    whatsapp: "Habari, nahitaji mfumo wa biashara kwa ajili ya ",
  },
];

export const servicePath = (s: Service) => `/huduma/${s.slug}`;
