import { PRODUCTS, type Product } from "./products";

export interface ProductPage {
  product: Product;
  /** Sets --product, the colour of the page and of the demo. Written in full so that Tailwind finds it. */
  tint: string;
  heading: string;
  /** For search engines. */
  description: string;
  /** What to try on the demo phone. The demo ticks them by their place in this list. */
  tasks: [string, string, string];
  features: { heading: string; text: string }[];
  /** What the product does not do, so that nobody expects it. */
  limit: string;
  action: string;
  whatsapp: string;
}

const product = (slug: string) => PRODUCTS.find((p) => p.slug === slug)!;

/** Every product with a demo. Simamia App has its own page, with real screens. */
export const PRODUCT_PAGES: ProductPage[] = [
  {
    product: product("simamia-chombo"),
    tint: "[--product:var(--color-chombo)]",
    heading: "Jua nani amelipa na nani amechelewa.",
    description:
      "Simamia Chombo ni app ya wenye pikipiki, bajaji na guta za mkataba. Jaribu simu ya mfano: angalia madeni, rekodi malipo na uandae SMS.",
    tasks: ["Fungua mteja aliyechelewa", "Rekodi malipo yake uone deni likipungua", "Andaa SMS ya ukumbusho"],
    features: [
      { heading: "Deni linajihesabu", text: "Unaandika malipo tu. App inakuambia siku zilizokosa, kilichochelewa na deni lililobaki kwenye kila mkataba." },
      { heading: "Chombo na mteja pamoja", text: "Kila mkataba una mteja, mdhamini na namba ya chombo. Deni likiisha, chombo kinaandikwa kuwa cha mteja." },
      { heading: "Mfanyakazi ana mipaka", text: "Mfanyakazi anaweza kurekodi malipo. Kufuta malipo au kuchukua chombo ni kwa boss pekee." },
    ],
    limit: "Simamia Chombo haipokei pesa. Mteja anakulipa wewe moja kwa moja, na wewe unaandika.",
    action: "Uliza kuhusu Simamia Chombo",
    whatsapp: "Habari, nina vyombo vya mkataba na ninataka kujua zaidi kuhusu Simamia Chombo.",
  },
  {
    product: product("simamia-nyumba"),
    tint: "[--product:var(--color-nyumba)]",
    heading: "Kodi, wapangaji na vyumba, bila daftari.",
    description:
      "Simamia Nyumba ni kwa wenye nyumba, vyumba na fremu za kupangisha. Jaribu simu ya mfano: angalia wanaodaiwa, pokea kodi na uone vyumba vilivyo wazi.",
    tasks: ["Fungua mpangaji anayedaiwa", "Pokea kodi uone amelipa hadi lini", "Andika kuwa mpangaji amehama"],
    features: [
      { heading: "Amelipa hadi lini?", text: "Wapangaji hulipa miezi tofauti kwa tarehe tofauti. App itaonyesha tarehe ambayo kodi ya kila mmoja inafika." },
      { heading: "Vyumba vilivyo wazi", text: "Mpangaji akihama, chumba kitaonekana kuwa wazi. Deni lake litabaki kwenye rekodi hadi alipe." },
      { heading: "Kumbusho na risiti", text: "App itaandika ujumbe wenye jina, chumba na kiasi. Utautuma mwenyewe kwa SMS au WhatsApp." },
    ],
    limit: "Simamia Nyumba haipokei kodi. Mpangaji atakulipa kama anavyokulipa sasa, na wewe utaandika.",
    action: "Tuambie kuhusu nyumba zako",
    whatsapp: "Habari, nina nyumba za kupangisha na ninataka kujua zaidi kuhusu Simamia Nyumba.",
  },
  {
    product: product("simamia-skuli"),
    tint: "[--product:var(--color-skuli)]",
    heading: "Mwalimu anaandika, mzazi anaona.",
    description:
      "Simamia Skuli ni mfumo wa usimamizi wa shule za Tanzania. Jaribu simu ya mfano: andika mahudhurio na alama, kisha uone anachoona mzazi.",
    tasks: ["Andika mahudhurio ya darasa", "Mpe Neema alama ya Hisabati", "Badili kwenda kwa mzazi uone zimefika"],
    features: [
      { heading: "Mahudhurio kwa mguso mmoja", text: "Darasa zima litaanza kama “Yupo”. Mwalimu atagusa wasiokuwepo tu, kisha ahifadhi." },
      { heading: "Alama na matokeo", text: "Mwalimu ataandika alama kwenye simu. Mfumo utapanga madaraja na wastani, bila kuhesabu kwa mkono." },
      { heading: "Ada bila mabishano", text: "Shule na mzazi wataona bili ileile, malipo yaleyale na deni lilelile." },
    ],
    limit: "Kila mzazi ataona taarifa za mtoto wake tu.",
    action: "Tuambie mahitaji ya shule yako",
    whatsapp: "Habari, ninafanya kazi shuleni na ninataka kujua zaidi kuhusu Simamia Skuli.",
  },
  {
    product: product("simamia-vikoba"),
    tint: "[--product:var(--color-vikoba)]",
    heading: "Daftari la kikoba ambalo kila mwanachama analiona.",
    description:
      "Simamia Vikoba ni kwa vikundi vya hisa na mikopo vinavyotumia daftari. Jaribu simu ya mfano: endesha kikao, kithibitishe, kisha uone anachoona mwanachama.",
    tasks: ["Endesha kikao hadi ukitume", "Kithibitishe kama mwenyekiti", "Fungua simu ya mwanachama"],
    features: [
      { heading: "Kikao kwa hatua", text: "Mahudhurio, hisa, marejesho, kisha hesabu ya fedha. App itasema kiasi kinachopaswa kuwepo kabla ya kufunga kikao." },
      { heading: "Viongozi wawili", text: "Aliyeandika kikao hawezi kukithibitisha mwenyewe. Kiongozi wa pili atakagua kwanza." },
      { heading: "Kila mtu ataona zake", text: "Mwanachama ataona hisa, mkopo na faini zake kwenye simu, bila kusubiri siku ya kikao." },
    ],
    limit: "Simamia Vikoba haishiki wala kuhamisha pesa. Zinabaki kwenye sanduku, benki au simu ya kikundi.",
    action: "Tuambie kuhusu kikoba chako",
    whatsapp: "Habari, niko kwenye kikoba na ninataka kujua zaidi kuhusu Simamia Vikoba.",
  },
  {
    product: product("simamia-kazi"),
    tint: "[--product:var(--color-kazi)]",
    heading: "Malipo yanaonekana kabla ya kuomba kazi.",
    description:
      "Simamia Kazi inaunganisha wafanyakazi wa siku na wa zamu na waajiri. Jaribu simu ya mfano: omba kazi, chagua mfanyakazi na uthibitishe malipo.",
    tasks: ["Omba kazi kama mfanyakazi", "Mchague Neema kama mwajiri", "Fika, lipwa, kisha uthibitishe umepokea"],
    features: [
      { heading: "Malipo, siku na saa", text: "Kila kazi inaonyesha malipo ya zamu, siku na masaa kabla mtu hajaomba." },
      { heading: "Mwajiri anayejulikana", text: "Kazi haionekani hadi biashara ithibitishwe. Aliyechaguliwa tu ndiye anayepewa mahali kamili." },
      { heading: "Ada kwa waliofika", text: "Mwajiri analipa ada ya TZS 3,000 kwa kila mfanyakazi aliyefika. Asiyefika, halipiwi." },
    ],
    limit: "Simamia Kazi haishiki mshahara. Mwajiri anamlipa mfanyakazi moja kwa moja, na wote wawili wanathibitisha.",
    action: "Tuambie kuhusu biashara yako",
    whatsapp: "Habari, ninataka kujua zaidi kuhusu Simamia Kazi.",
  },
  {
    product: product("simamia-foleni"),
    tint: "[--product:var(--color-foleni)]",
    heading: "Subiri ukijua zamu yako ni lini.",
    description:
      "Simamia Foleni ni foleni ya kidijitali kwa kliniki, benki, vyuo na ofisi. Jaribu simu ya mfano: chukua namba, kisha umwite anayefuata kama mhudumu.",
    tasks: ["Chukua namba kama mteja", "Ita anayefuata kama mhudumu, hadi ufike wewe", "Rudi kwa mteja uone zamu yako"],
    features: [
      { heading: "Hakuna app ya kupakua", text: "Mteja anapiga picha QR, anachagua huduma na kupata namba. Hahitaji akaunti." },
      { heading: "Idara moja hadi nyingine", text: "Mhudumu anamhamisha mteja kutoka mapokezi kwenda kwa daktari au maabara. Ukurasa wake unaonyesha namba mpya." },
      { heading: "Kipaumbele kwa wanaohitaji", text: "Dharura, wazee, wajawazito na wenye ulemavu wanaweza kupewa nafasi ya mbele." },
    ],
    limit: "Muda wa kusubiri ni makadirio, na meza ya mhudumu inahitaji intaneti.",
    action: "Tuambie kuhusu foleni yako",
    whatsapp: "Habari, tuna wateja wanaosubiri kwenye foleni na ninataka kujua zaidi kuhusu Simamia Foleni.",
  },
  {
    product: product("simamia-fundi"),
    tint: "[--product:var(--color-fundi)]",
    heading: "Bei mliyokubaliana haipandi kimyakimya.",
    description:
      "Simamia Fundi inakuunganisha na mafundi waliothibitishwa. Jaribu simu ya mfano: linganisha bei, jibu ombi la kuongeza bei na ukague kazi.",
    tasks: ["Linganisha bei, kisha ukubali moja", "Omba nyongeza kama fundi, kisha ujibu kama mteja", "Kagua kazi na uandike malipo"],
    features: [
      { heading: "Ufundi na vifaa, kila kimoja peke yake", text: "Kila fundi anatenganisha gharama ya kazi na ya vifaa, kwa hiyo unalinganisha bei kwa haki." },
      { heading: "Bei mpya inahitaji idhini", text: "Fundi akihitaji zaidi, anaomba na kutoa sababu. Ukikataa, bei ya kwanza inabaki." },
      { heading: "Kagua kabla ya kulipa", text: "Unathibitisha kazi kwanza. Kama haijakamilika, unairudisha kwa fundi." },
    ],
    limit: "Simamia Fundi haishiki pesa. Unamlipa fundi moja kwa moja, na wote wawili mnathibitisha.",
    action: "Tuambie kuhusu kazi zako",
    whatsapp: "Habari, ninataka kujua zaidi kuhusu Simamia Fundi.",
  },
  {
    product: product("simamia-jengo"),
    tint: "[--product:var(--color-jengo)]",
    heading: "Jua pesa ya ujenzi imekwenda wapi.",
    description:
      "Simamia Jengo inamwonyesha mwenye ujenzi pesa na vifaa vyake vimekwenda wapi. Jaribu simu ya mfano: tuma pesa, nunua saruji na uhesabu iliyofika.",
    tasks: ["Andika pesa uliyotuma kama mmiliki", "Nunua saruji kama fundi mkuu", "Hesabu mifuko iliyofika kama mhakiki"],
    features: [
      { heading: "Pesa isiyoelezwa", text: "Ununuzi bila picha ya risiti, au vifaa ambavyo havijathibitishwa kufika, vinaonekana juu kabisa kwenye simu yako." },
      { heading: "Aliyenunua hathibitishi", text: "Mtu wa pili anahesabu vifaa vilivyofika na kuvipiga picha. Fundi mkuu hawezi kuthibitisha alichonunua." },
      { heading: "Rekodi hazipotei", text: "Kosa linafutwa kwa kuandika sababu, na rekodi inabaki ikionekana. App inafanya kazi hata bila intaneti." },
    ],
    limit: "Simamia Jengo haishiki wala kuhamisha pesa. Inafanya udanganyifu uwe mgumu, lakini haiwezi kuwazuia watu wawili wanaoshirikiana.",
    action: "Tuambie kuhusu ujenzi wako",
    whatsapp: "Habari, nina ujenzi unaoendelea na ninataka kujua zaidi kuhusu Simamia Jengo.",
  },
];
