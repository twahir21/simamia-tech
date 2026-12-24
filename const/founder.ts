import { PHONE_DISPLAY, WHATSAPP_HREF } from "./contact";

export const FOUNDER = {
  name: "Twahir Sudy",
  alias: "BlackCoder",
  role: "Mwanzilishi na Mhandisi Mkuu",
  location: "Dar es Salaam, Tanzania",
  photo: "/twahir-sudy.webp",
  cv: "/CV_Twahir.pdf" as string | null,
  card: "/Kadi_Twahir_Sudy.pdf",
  /** Personal address. The company uses CONTACT_EMAIL. */
  email: "twahirsudy3@gmail.com",
  phoneDisplay: PHONE_DISPLAY,
  phoneHref: `tel:${PHONE_DISPLAY.replaceAll(" ", "")}`,
  whatsapp: WHATSAPP_HREF,
  github: "https://github.com/twahir21",
};

export const FOUNDER_SOCIALS = [
  { label: "GitHub", href: FOUNDER.github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/twahir-sudy-ab0620270/" },
  { label: "Instagram", href: "https://www.instagram.com/blackcoder_21/" },
  { label: "TikTok", href: "https://www.tiktok.com/@blackhacker_21" },
];

export const FOUNDER_SKILLS = [
  { group: "Kuu", items: ["TypeScript", "Elysia.js", "Drizzle ORM", "Qwik", "Python", "Expo"] },
  { group: "Natumia pia", items: ["Next.js", "Tailwind CSS", "Postgres", "Bun"] },
  { group: "Najifunza", items: ["Flutter", "Cyber security", "Networking", "AI / ML"] },
];

/** What he built in Simamia App. From his CV; keep the two in step. */
export const SIMAMIA_APP_FACTS = [
  "Ipo Google Play, na ina watumiaji zaidi ya 100",
  "Inafanya kazi bila intaneti, kwa Kiswahili na Kiingereza",
  "Nimejenga programu ya simu, tovuti, paneli ya usimamizi na API",
];

/** From his CV; keep the two in step. */
export const FOUNDER_HISTORY = [
  {
    title: "Uzoefu",
    items: [
      { name: `Mwanzilishi na mtengenezaji, Simamia`, period: "2025 hadi sasa", text: "Mfumo wa kusimamia biashara kwa simu: mauzo, stoo, madeni, matumizi na faida." },
      { name: "Mobile Developer (Contributor), Smartinno Engineering", period: "Juni hadi Julai 2026", text: "Nilichangia Safari Pro, programu ya simu ya React Native: kujenga skrini na kuziunganisha na API." },
    ],
  },
  {
    title: "Elimu",
    items: [
      { name: "Shahada ya Computer Science, IFM", period: "2026 hadi sasa", text: "Institute of Finance Management." },
      { name: "Masomo ya Computer Engineering, DIT", period: "2023 hadi 2025", text: "Dar es Salaam Institute of Technology. Nilisoma miaka miwili ya shahada." },
    ],
  },
];
