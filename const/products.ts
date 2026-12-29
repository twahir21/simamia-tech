export interface Product {
  name: string;
  /** App icon in public/. */
  logo: string;
  description: string;
  status: "Inapatikana sasa" | "Inakuja hivi karibuni" | "Ipo kwenye mipango";
  href?: string;
}

export const PRODUCTS: Product[] = [
  {
    name: "Simamia App",
    logo: "/logo.png",
    description:
      "Mauzo, stoo, madeni ya wateja na faida ya kila siku kwa wenye maduka. Ipo kwenye simu yako, kwa Kiswahili, hata bila intaneti.",
    status: "Inapatikana sasa",
    href: "https://simamia.co.tz",
  },
  {
    name: "Simamia Chombo",
    logo: "/logos/chombo.svg",
    description:
      "Kwa wenye pikipiki, bajaji na guta za mkataba. Jua nani amelipa, nani amechelewa na deni lililobaki.",
    status: "Inakuja hivi karibuni",
    href: "https://chombo.simamia.co.tz",
  },
  {
    name: "Simamia Nyumba",
    logo: "/logos/nyumba.svg",
    description:
      "Kwa wenye nyumba, vyumba na fremu za kupangisha. Itakuonyesha nani amelipa kodi, nani amechelewa na mkataba upi unakaribia kuisha.",
    status: "Ipo kwenye mipango",
  },
  {
    name: "Simamia Skuli",
    logo: "/logos/skuli.svg",
    description: "Mfumo wa usimamizi wa shule za Tanzania.",
    status: "Ipo kwenye mipango",
  },
  {
    name: "Simamia Vikoba",
    logo: "/logos/vikoba.svg",
    description:
      "Kwa vikoba vya mtaani vinavyotumia daftari. Itatunza rekodi za hisa, mikopo, faini na mgao, na kila mwanachama ataona zake. Pesa zinabaki kwenye kikundi.",
    status: "Ipo kwenye mipango",
  },
  {
    name: "Simamia Kazi",
    logo: "/logos/kazi.svg",
    description:
      "Kazi za siku na za zamu. Mfanyakazi anaona malipo kabla ya kuomba, na mwajiri analipa ada kwa waliofika tu.",
    status: "Inakuja hivi karibuni",
  },
  {
    name: "Simamia Foleni",
    logo: "/logos/foleni.svg",
    description:
      "Kwa kliniki, benki, vyuo na ofisi. Mteja anachukua namba kwa simu na kuona makadirio ya muda wa kusubiri. Mhudumu anamwita anayefuata kwa kubonyeza mara moja.",
    status: "Inakuja hivi karibuni",
  },
  {
    name: "Simamia Fundi",
    logo: "/logos/fundi.svg",
    description:
      "Mafundi waliothibitishwa. Bei inaandikwa kabla kazi haijaanza, na haipandi bila mteja kukubali.",
    status: "Inakuja hivi karibuni",
  },
];
