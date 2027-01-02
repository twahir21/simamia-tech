export interface Product {
  name: string;
  /** Address of its page: /<slug>. */
  slug: string;
  /** App icon in public/. */
  logo: string;
  description: string;
  status: "Inapatikana sasa" | "Inakuja hivi karibuni" | "Ipo kwenye mipango";
  href?: string;
}

export const productPath = ({ slug }: Product) => `/${slug}`;

export const PRODUCTS: Product[] = [
  {
    name: "Simamia App",
    slug: "simamia-app",
    logo: "/logo.png",
    description:
      "Mauzo, stoo, madeni ya wateja na faida ya kila siku kwa wenye maduka. Ipo kwenye simu yako, kwa Kiswahili, hata bila intaneti.",
    status: "Inapatikana sasa",
    href: "https://simamia.co.tz",
  },
  {
    name: "Simamia Chombo",
    slug: "simamia-chombo",
    logo: "/logos/chombo.svg",
    description:
      "Kwa wenye pikipiki, bajaji na guta za mkataba. Jua nani amelipa, nani amechelewa na deni lililobaki.",
    status: "Inakuja hivi karibuni",
    href: "https://chombo.simamia.co.tz",
  },
  {
    name: "Simamia Nyumba",
    slug: "simamia-nyumba",
    logo: "/logos/nyumba.svg",
    description:
      "Kwa wenye nyumba, vyumba na fremu za kupangisha. Itakuonyesha nani amelipa kodi, nani amechelewa na mkataba upi unakaribia kuisha.",
    status: "Ipo kwenye mipango",
  },
  {
    name: "Simamia Skuli",
    slug: "simamia-skuli",
    logo: "/logos/skuli.svg",
    description: "Mfumo wa usimamizi wa shule za Tanzania.",
    status: "Ipo kwenye mipango",
  },
  {
    name: "Simamia Vikoba",
    slug: "simamia-vikoba",
    logo: "/logos/vikoba.svg",
    description:
      "Kwa vikoba vya mtaani vinavyotumia daftari. Itatunza rekodi za hisa, mikopo, faini na mgao, na kila mwanachama ataona zake. Pesa zinabaki kwenye kikundi.",
    status: "Ipo kwenye mipango",
  },
  {
    name: "Simamia Kazi",
    slug: "simamia-kazi",
    logo: "/logos/kazi.svg",
    description:
      "Kazi za siku na za zamu. Mfanyakazi anaona malipo kabla ya kuomba, na mwajiri analipa ada kwa waliofika tu.",
    status: "Inakuja hivi karibuni",
  },
  {
    name: "Simamia Foleni",
    slug: "simamia-foleni",
    logo: "/logos/foleni.svg",
    description:
      "Kwa kliniki, benki, vyuo na ofisi. Mteja anachukua namba kwa simu na kuona makadirio ya muda wa kusubiri. Mhudumu anamwita anayefuata kwa kubonyeza mara moja.",
    status: "Inakuja hivi karibuni",
  },
  {
    name: "Simamia Fundi",
    slug: "simamia-fundi",
    logo: "/logos/fundi.svg",
    description:
      "Mafundi waliothibitishwa. Bei inaandikwa kabla kazi haijaanza, na haipandi bila mteja kukubali.",
    status: "Inakuja hivi karibuni",
  },
  {
    name: "Simamia Jengo",
    slug: "simamia-jengo",
    logo: "/logos/jengo.svg",
    description:
      "Kwa wanaojenga nyumba au jengo. Jua pesa na vifaa vya ujenzi vimekwenda wapi: risiti ya kila ununuzi, na mtu wa pili anayehesabu vilivyofika.",
    status: "Inakuja hivi karibuni",
  },
];
