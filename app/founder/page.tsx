import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Download, Mail, MapPin, Phone as PhoneIcon } from "lucide-react";
import { FaGithub, FaWhatsapp } from "react-icons/fa6";
import { RailLine } from "@/components/BrandLine";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { Phone } from "@/components/Phone";
import { SmoothScrollProvider } from "@/components/Scroll";
import { ScrollScenes } from "@/components/ScrollScenes";
import { buttonGhost, buttonLight, buttonOutline, buttonPrimary } from "@/components/buttons";
import { CLIENT_WORK } from "@/const/clients";
import { COMPANY_NAME } from "@/const/company";
import { FOUNDER, FOUNDER_HISTORY, FOUNDER_SKILLS, FOUNDER_SOCIALS, SIMAMIA_APP_FACTS } from "@/const/founder";
import { FOUNDER_IMAGE, FOUNDER_JSON_LD, pageMetadata } from "@/const/seo";
import { PRODUCTS } from "@/const/products";
import { WorkCard } from "@/home/components/Clients";

export const metadata: Metadata = pageMetadata({
  title: `${FOUNDER.name} (${FOUNDER.alias}) | Portfolio, mwanzilishi wa ${COMPANY_NAME}`,
  description: `Portfolio ya ${FOUNDER.name}, software engineer Dar es Salaam na mwanzilishi wa ${COMPANY_NAME}. Tazama kazi zake, ujuzi, CV na mawasiliano.`,
  path: "/founder",
  image: FOUNDER_IMAGE,
});

const [APP, CHOMBO, ...PLANNED] = PRODUCTS;

const CONTACTS = [
  { label: "Simu", value: FOUNDER.phoneDisplay, href: FOUNDER.phoneHref, Icon: PhoneIcon },
  { label: "Barua pepe", value: FOUNDER.email, href: `mailto:${FOUNDER.email}`, Icon: Mail },
  { label: "GitHub", value: FOUNDER.github.replace("https://", ""), href: FOUNDER.github, Icon: FaGithub },
  { label: "Mahali", value: FOUNDER.location, Icon: MapPin },
];

const heading = "font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.08] text-balance text-ink";
const section = "pt-24 lg:pt-32";
const textLink = "text-simamia underline-offset-4 hover:underline";
const panel = "on-colour grid items-center gap-12 overflow-hidden rounded-2xl px-6 pt-10 text-white sm:px-10 lg:gap-14 lg:px-14";

export default function FounderPage() {
  return (
    <SmoothScrollProvider>
      <JsonLd data={FOUNDER_JSON_LD} />
      <Navbar />
      <main className="relative bg-white">
        <RailLine className="text-sky" />
        <ScrollScenes className="relative px-6 pb-24 pt-28 md:px-[8%] lg:pb-36 lg:pt-36">
          <section className="grid items-center gap-10 md:grid-cols-[1fr_minmax(0,320px)] md:gap-16">
            <div>
              <h1 className="font-display text-[clamp(2.75rem,6.5vw,5.5rem)] leading-[1.04] text-ink">{FOUNDER.name}</h1>
              <p className="mt-5 text-lg font-semibold text-simamia">
                {FOUNDER.role}, {COMPANY_NAME}. Anajulikana pia kama {FOUNDER.alias}.
              </p>
              <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-body">
                Ninajenga programu za wavuti na za simu zenye kasi, kwa matumizi halisi ya kila siku. Kupitia{" "}
                {COMPANY_NAME}, ninasaidia biashara za Tanzania kubuni, kuzindua na kukuza bidhaa zao za kidijitali.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={FOUNDER.whatsapp} target="_blank" rel="noopener noreferrer" className={buttonPrimary}>
                  <FaWhatsapp aria-hidden className="h-5 w-5" />
                  Niandikie WhatsApp
                </a>
                {FOUNDER.cv && (
                  <a href={FOUNDER.cv} download className={buttonOutline}>
                    <Download aria-hidden className="h-4 w-4" />
                    Pakua CV
                  </a>
                )}
                <a href={FOUNDER.card} download className={buttonOutline}>
                  <Download aria-hidden className="h-4 w-4" />
                  Pakua kadi ya biashara
                </a>
              </div>
            </div>
            <Image
              src={FOUNDER.photo}
              alt={`Picha ya ${FOUNDER.name}`}
              width={1000}
              height={1052}
              sizes="320px"
              preload
              className="order-first h-auto w-full max-w-[240px] rounded-2xl ring-1 ring-navy/15 md:order-none md:max-w-none"
            />
          </section>

          <section aria-label="Mawasiliano" className="mt-14 border-y border-navy/15 py-8 lg:mt-20">
            <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2 xl:flex xl:justify-between">
              {CONTACTS.map(({ label, value, href, Icon }) => (
                <div key={label} className="grid grid-cols-[1.25rem_1fr] gap-x-3">
                  <dt className="contents text-body">
                    <Icon aria-hidden className="mt-1 h-5 w-5 text-simamia" />
                    <span className="text-body">{label}</span>
                  </dt>
                  <dd className="col-start-2 text-lg font-semibold">
                    {href ? (
                      <a
                        href={href}
                        {...(href.startsWith("https") && { target: "_blank", rel: "noopener noreferrer" })}
                        className="inline-block py-1 text-ink underline-offset-4 hover:text-simamia hover:underline"
                      >
                        {value}
                      </a>
                    ) : (
                      <span className="inline-block py-1 text-ink">{value}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className={section}>
            <h2 className={heading}>Bidhaa ninazojenga</h2>

            <div data-scene="panel" className="mt-10 lg:mt-14">
              <article className={`bg-simamia lg:grid-cols-[1.15fr_1fr] ${panel}`}>
                <div className="lg:pb-14">
                  <h3 className="font-display text-4xl leading-tight lg:text-5xl">{APP.name}</h3>
                  <p className="mt-2 font-semibold">{APP.status}</p>
                  <p className="mt-5 max-w-[48ch] text-lg leading-relaxed">{APP.description}</p>
                  <ul className="mt-6 grid gap-3 text-lg">
                    {SIMAMIA_APP_FACTS.map((fact) => (
                      <li key={fact} className="flex gap-3">
                        <Check aria-hidden className="mt-1 h-5 w-5 shrink-0" />
                        {fact}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <a href={APP.href} target="_blank" rel="noopener noreferrer" className={buttonLight}>
                      Fungua simamia.co.tz
                      <ArrowUpRight aria-hidden className="h-5 w-5" />
                    </a>
                    <Link href="/simamia-app" className={buttonGhost}>
                      Tazama inavyofanya kazi
                      <ArrowRight aria-hidden className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
                {/* The phones stand on the edge of the panel. */}
                <div className="flex h-72 items-start justify-center gap-5 self-end sm:h-96 lg:h-[26rem]">
                  <div data-lift="45" className="w-1/2 max-w-[15rem]">
                    <Phone
                      src="/screens/simamia-historia.webp"
                      alt="Simamia App: historia ya mauzo na jumla ya mapato ya leo"
                      sizes="(min-width: 1024px) 240px, 45vw"
                    />
                  </div>
                  <div data-lift="85" className="mt-12 w-1/2 max-w-[15rem]">
                    <Phone
                      src="/screens/simamia-ripoti.webp"
                      alt="Simamia App: orodha ya ripoti za biashara, ikiwemo faida, stoo na madeni"
                      sizes="(min-width: 1024px) 240px, 45vw"
                    />
                  </div>
                </div>
              </article>
            </div>

            <div data-scene="panel" className="mt-8">
              <article className={`bg-chombo pb-10 lg:grid-cols-[1fr_1.3fr] lg:pb-14 lg:pt-14 ${panel}`}>
                <div>
                  <h3 className="font-display text-4xl leading-tight lg:text-5xl">{CHOMBO.name}</h3>
                  <p className="mt-2 font-semibold">{CHOMBO.status}</p>
                  <p className="mt-5 max-w-[42ch] text-lg leading-relaxed">{CHOMBO.description}</p>
                  <a href={CHOMBO.href} target="_blank" rel="noopener noreferrer" className={`mt-8 ${buttonLight}`}>
                    Tazama Simamia Chombo
                    <ArrowUpRight aria-hidden className="h-5 w-5" />
                  </a>
                </div>
                <figure data-slide="60">
                  <Image
                    src="/screens/chombo.webp"
                    alt="Simamia Chombo: muhtasari wa vyombo, mikataba na hali ya malipo ya kila mteja"
                    width={1311}
                    height={874}
                    sizes="(min-width: 1024px) 45vw, 90vw"
                    className="h-auto w-full rounded-xl"
                  />
                  <figcaption className="mt-4 text-sm">Mfano wa skrini. Takwimu ni za maonyesho tu.</figcaption>
                </figure>
              </article>
            </div>

            <h3 className="mt-16 text-2xl font-bold text-ink">Zinazofuata, zipo kwenye mipango</h3>
            <ul data-scene="rows" className="mt-6 divide-y divide-navy/15 border-y border-navy/15">
              {PLANNED.map((p) => (
                <li key={p.name} className="grid grid-cols-[3.5rem_1fr] items-start gap-x-5 gap-y-2 py-6 lg:grid-cols-[3.5rem_16rem_1fr] lg:items-center">
                  <Image src={p.logo} alt="" width={56} height={56} className="h-14 w-14 max-lg:row-span-2" />
                  <h4 className="text-xl font-bold text-ink">{p.name}</h4>
                  <p className="max-w-[65ch] text-lg leading-relaxed text-body">{p.description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className={section}>
            <h2 className={heading}>Tovuti nilizojengea wateja</h2>
            <div data-scene="cards" className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:mt-14 lg:gap-y-20">
              {CLIENT_WORK.map((work) => (
                <div key={work.name}>
                  <WorkCard work={work} sizes="(min-width: 768px) 41vw, 100vw" />
                </div>
              ))}
            </div>
          </section>

          <section className={`${section} grid gap-16 lg:grid-cols-2 lg:gap-20`}>
            {FOUNDER_HISTORY.map((group) => (
              <div key={group.title}>
                <h2 className={heading}>{group.title}</h2>
                <ul data-scene="rows" className="mt-8 grid gap-9">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <h3 className="text-xl font-bold text-ink">{item.name}</h3>
                      <p className="mt-1 font-semibold text-simamia">{item.period}</p>
                      <p className="mt-2 max-w-[52ch] text-lg leading-relaxed text-body">{item.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className={`${section} grid gap-16 lg:grid-cols-2 lg:gap-20`}>
            <div>
              <h2 className={heading}>Ujuzi</h2>
              <dl data-scene="rows" className="mt-8 grid gap-6">
                {FOUNDER_SKILLS.map((s) => (
                  <div key={s.group} className="grid gap-1 sm:grid-cols-[8.75rem_1fr]">
                    <dt className="text-lg text-body">{s.group}</dt>
                    <dd className="text-lg font-semibold text-ink">{s.items.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h2 className={heading}>Mitandao</h2>
              <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-lg">
                {FOUNDER_SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={`inline-block py-2 ${textLink}`}>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </ScrollScenes>
      </main>
      <Footer
        contact={{
          title: "Una mradi? Tuongee.",
          text: `Niandikie WhatsApp, nipigie au tuma barua pepe. Nipo ${FOUNDER.location}.`,
          email: FOUNDER.email,
          emailHref: `mailto:${FOUNDER.email}?subject=${encodeURIComponent("Mradi mpya")}`,
          children: (
            <a href={FOUNDER.github} target="_blank" rel="noopener noreferrer" className={buttonGhost}>
              <FaGithub aria-hidden className="h-5 w-5" />
              GitHub
            </a>
          ),
        }}
      />
    </SmoothScrollProvider>
  );
}
