import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { RailLine } from "@/components/BrandLine";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SmoothScrollProvider } from "@/components/Scroll";
import { buttonOutline, buttonPrimary } from "@/components/buttons";
import { CLIENT_WORK } from "@/const/clients";
import { START_PROJECT_HREF } from "@/const/contact";
import { COMPANY_NAME } from "@/const/company";
import { FOUNDER, FOUNDER_SKILLS, FOUNDER_SOCIALS } from "@/const/founder";
import { PRODUCTS } from "@/const/products";

export const metadata: Metadata = {
  title: `Twahir Sudy (BlackCoder), Mwanzilishi wa ${COMPANY_NAME}`,
  description:
    `Twahir Sudy, mwanzilishi na mhandisi mkuu wa ${COMPANY_NAME}, Dar es Salaam. Anajenga tovuti, programu za simu na mifumo ya biashara.`,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: FOUNDER.name,
  alternateName: FOUNDER.alias,
  jobTitle: FOUNDER.role,
  email: `mailto:${FOUNDER.email}`,
  worksFor: {
    "@type": "Organization",
    name: COMPANY_NAME,
    founder: { "@type": "Person", name: FOUNDER.name },
  },
  address: { "@type": "PostalAddress", addressLocality: "Dar es Salaam", addressCountry: "TZ" },
  sameAs: FOUNDER_SOCIALS.map((s) => s.href),
};

const PROJECTS: { title: string; items: { name: string; description: string; logo?: string; status?: string; href?: string }[] }[] = [
  { title: "Bidhaa za kampuni", items: PRODUCTS },
  { title: "Kazi za wateja", items: CLIENT_WORK },
];

const heading = "font-display text-3xl leading-tight text-ink";
const row = "grid gap-8 border-t border-navy/15 py-16 md:grid-cols-[220px_1fr] md:gap-16";
const textLink = "text-simamia underline-offset-4 hover:underline";

export default function FounderPage() {
  return (
    <SmoothScrollProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main className="relative bg-white">
        <RailLine className="text-sky" />
        <div className="relative px-6 pb-12 pt-28 md:px-[8%] lg:pt-36">
          <section className="grid items-center gap-10 pb-20 md:grid-cols-[1fr_320px] md:gap-16">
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
                <a href={START_PROJECT_HREF} className={buttonPrimary}>
                  Anza mradi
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
              width={360}
              height={349}
              sizes="320px"
              preload
              className="order-first h-auto w-full max-w-[240px] rounded-2xl md:order-none md:max-w-none"
            />
          </section>

          {PROJECTS.map((group) => (
            <section key={group.title} className={row}>
              <h2 className={heading}>{group.title}</h2>
              <ul className="divide-y divide-navy/10">
                {group.items.map((p) => (
                  <li key={p.name} className="flex gap-5 py-7 first:pt-0 last:pb-0">
                    {p.logo && <Image src={p.logo} alt="" width={56} height={56} className="h-14 w-14 shrink-0" />}
                    <div>
                    <h3 className="text-xl font-bold">
                      {p.href ? (
                        <a
                          href={p.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 ${textLink}`}
                        >
                          {p.name}
                          <ArrowUpRight aria-hidden className="h-4 w-4" />
                        </a>
                      ) : (
                        p.name
                      )}
                    </h3>
                    {p.status && <p className="mt-1 font-medium text-chombo">{p.status}</p>}
                    <p className="mt-2 max-w-[60ch] text-lg leading-relaxed text-body">{p.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section className={row}>
            <h2 className={heading}>Ujuzi</h2>
            <dl className="grid gap-6">
              {FOUNDER_SKILLS.map((s) => (
                <div key={s.group} className="grid gap-1 sm:grid-cols-[140px_1fr]">
                  <dt className="text-body">{s.group}</dt>
                  <dd className="text-lg">{s.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className={row}>
            <h2 className={heading}>Mitandao</h2>
            <ul className="flex flex-wrap gap-x-8 gap-y-2 text-lg">
              {FOUNDER_SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={`inline-block py-2 ${textLink}`}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
