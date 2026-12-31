import type { Metadata } from "next";
import { COMPANY_NAME, COMPANY_SHORT_NAME, SITE_URL } from "./company";
import { CONTACT_EMAIL, PHONE_DISPLAY } from "./contact";
import { FOUNDER, FOUNDER_SKILLS, FOUNDER_SOCIALS } from "./founder";
import { productPath, type Product } from "./products";
import { SERVICES, servicePath, type Service } from "./services";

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
const APP_ID = "https://simamia.co.tz/#application";
const ADDRESS = { "@type": "PostalAddress", addressLocality: "Dar es Salaam", addressCountry: "TZ" };

/** The path from the home page to a page, as Google shows it in results. */
function breadcrumb(name: string, path: string) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: COMPANY_NAME, item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
    ],
  };
}

function serviceNode(s: Service) {
  const url = `${SITE_URL}${servicePath(s)}`;
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: s.name,
    description: s.description,
    url,
    areaServed: { "@type": "Country", name: "Tanzania" },
    provider: { "@type": "Organization", "@id": COMPANY_ID, name: COMPANY_NAME, url: `${SITE_URL}/` },
  };
}

export const serviceJsonLd = (s: Service) => ({
  "@context": "https://schema.org",
  "@graph": [
    serviceNode(s),
    breadcrumb(s.name, servicePath(s)),
    {
      "@type": "FAQPage",
      inLanguage: "sw",
      mainEntity: s.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
});

/** Only the path: these products are not on sale yet, so they are not described as finished apps. */
export const productJsonLd = (p: Product) => ({
  "@context": "https://schema.org",
  "@graph": [breadcrumb(p.name, productPath(p))],
});

export const APP_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": APP_ID,
      name: "Simamia App",
      url: "https://simamia.co.tz",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Android, Web",
      inLanguage: ["sw", "en"],
      creator: { "@type": "Organization", "@id": COMPANY_ID, name: COMPANY_NAME, url: `${SITE_URL}/` },
    },
    breadcrumb("Simamia App", "/simamia-app"),
  ],
};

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
      areaServed: { "@type": "Country", name: "Tanzania" },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: PHONE_DISPLAY,
        email: CONTACT_EMAIL,
        availableLanguage: ["Swahili", "English"],
      },
      makesOffer: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: serviceNode(s) })),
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
  breadcrumb: breadcrumb(FOUNDER.name, "/founder"),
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
