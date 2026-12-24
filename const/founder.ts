import { CONTACT_EMAIL, PHONE_DISPLAY, WHATSAPP_HREF } from "./contact";

export const FOUNDER = {
  name: "Twahir Sudy",
  alias: "BlackCoder",
  role: "Mwanzilishi na Mhandisi Mkuu",
  location: "Dar es Salaam, Tanzania",
  photo: "/twahir-sudy.webp",
  cv: "/CV_Twahir.pdf" as string | null,
  card: "/Kadi_Twahir_Sudy.pdf",
  email: CONTACT_EMAIL,
  phoneDisplay: PHONE_DISPLAY,
  whatsapp: WHATSAPP_HREF,
};

export const FOUNDER_SOCIALS = [
  { label: "GitHub", href: "https://github.com/twahir21" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/twahir-sudy-ab0620270/" },
  { label: "Instagram", href: "https://www.instagram.com/blackcoder_21/" },
  { label: "TikTok", href: "https://www.tiktok.com/@blackhacker_21" },
];

export const FOUNDER_SKILLS = [
  { group: "Kuu", items: ["TypeScript", "Elysia.js", "Drizzle ORM", "Qwik", "Python", "Expo"] },
  { group: "Natumia pia", items: ["Next.js", "Tailwind CSS", "Postgres", "Bun"] },
  { group: "Najifunza", items: ["Flutter", "Cyber security", "Networking", "AI / ML"] },
];
