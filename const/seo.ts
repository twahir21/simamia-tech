import type { Metadata } from "next";
import { COMPANY_NAME, COMPANY_SHORT_NAME, SITE_URL } from "./company";
import { CONTACT_EMAIL, PHONE_DISPLAY } from "./contact";
import { FOUNDER, FOUNDER_SKILLS, FOUNDER_SOCIALS } from "./founder";

interface Page {
  title: string;
  description: string;
  /** Starts with a slash. */
  path: string;
  /** Share image in public/, 1200 x 630. */
  image: { url: string; alt: string };
}

/** Everything a page tells search engines and link previews about itself. */
export function pageMetadata({ title, description, path, image }: Page): Metadata {
  const images = [{ ...image, width: 1200, height: 630 }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: COMPANY_NAME, locale: "sw_TZ", url: path, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export const COMPANY_IMAGE = { url: "/og/simamia-tech.png", alt: `${COMPANY_NAME}, Dar es Salaam, Tanzania` };
export const FOUNDER_IMAGE = { url: "/og/twahir-sudy.png", alt: `${FOUNDER.name}, mwanzilishi wa ${COMPANY_NAME}` };

const COMPANY_ID = `${SITE_URL}/#company`;
const FOUNDER_ID = `${SITE_URL}/founder#person`;
const ADDRESS = { "@type": "PostalAddress", addressLocality: "Dar es Salaam", addressCountry: "TZ" };

/** Tells search engines that the company and its founder belong together. */
export const COMPANY_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": COMPANY_ID,
      name: COMPANY_NAME,
      alternateName: COMPANY_SHORT_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/logo.png`,
      email: CONTACT_EMAIL,
      telephone: PHONE_DISPLAY,
      address: ADDRESS,
      founder: { "@type": "Person", "@id": FOUNDER_ID, name: FOUNDER.name, url: `${SITE_URL}/founder` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: COMPANY_NAME,
      alternateName: COMPANY_SHORT_NAME,
      url: `${SITE_URL}/`,
      inLanguage: "sw",
      publisher: { "@id": COMPANY_ID },
    },
  ],
};

export const FOUNDER_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}/founder`,
  inLanguage: "sw",
  mainEntity: {
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: FOUNDER.name,
    alternateName: FOUNDER.alias,
    jobTitle: FOUNDER.role,
    url: `${SITE_URL}/founder`,
    image: `${SITE_URL}${FOUNDER.photo}`,
    email: FOUNDER.email,
    telephone: FOUNDER.phoneDisplay,
    address: ADDRESS,
    worksFor: { "@type": "Organization", "@id": COMPANY_ID, name: COMPANY_NAME, url: `${SITE_URL}/` },
    knowsAbout: FOUNDER_SKILLS.slice(0, 2).flatMap((s) => s.items),
    sameAs: FOUNDER_SOCIALS.map((s) => s.href),
  },
};
