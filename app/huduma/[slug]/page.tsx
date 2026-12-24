import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { RailLine } from "@/components/BrandLine";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { SmoothScrollProvider } from "@/components/Scroll";
import { buttonOutline, buttonPrimary, buttonRow } from "@/components/buttons";
import { COMPANY_NAME } from "@/const/company";
import { whatsappHref } from "@/const/contact";
import { COMPANY_IMAGE, pageMetadata, serviceJsonLd } from "@/const/seo";
import { SERVICES, servicePath } from "@/const/services";
import { WorkCard } from "@/home/components/Clients";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map(({ slug }) => ({ slug }));
}

async function findService({ params }: Props) {
  const { slug } = await params;
  return SERVICES.find((s) => s.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const service = await findService(props);
  return pageMetadata({
    title: `${service.title} | ${COMPANY_NAME}`,
    description: service.description,
    path: servicePath(service),
    image: COMPANY_IMAGE,
  });
}

const heading = "font-display text-[clamp(1.9rem,3.2vw,3rem)] leading-[1.1] text-balance text-ink";
const link = "text-simamia underline-offset-4 hover:underline";

export default async function ServicePage(props: Props) {
  const service = await findService(props);

  return (
    <SmoothScrollProvider>
      <JsonLd data={serviceJsonLd(service)} />
      <Navbar />
      <main className="relative bg-white">
        <RailLine className="text-sky" />
        <div className="relative px-6 pb-12 pt-22 md:px-[8%] lg:pb-36 lg:pt-36">
          <nav aria-label="Ulipo" className="text-body">
            <Link href="/" className={link}>
              Mwanzo
            </Link>{" "}
            / <span aria-current="page">{service.name}</span>
          </nav>
          <h1 className="mt-3 max-w-[20ch] font-display lg:mt-6 text-[clamp(2.125rem,5.5vw,4.75rem)] leading-[1.06] text-balance text-ink">
            {service.heading}
          </h1>
          <p className="mt-4 max-w-[58ch] text-[1.0625rem] lg:mt-6 leading-relaxed text-body lg:text-xl">{service.intro}</p>
          <div className={`mt-6 lg:mt-9 ${buttonRow}`}>
            <a href={whatsappHref(service.whatsapp)} target="_blank" rel="noopener noreferrer" className={buttonPrimary}>
              <FaWhatsapp aria-hidden className="h-5 w-5" />
              Tuandikie WhatsApp
            </a>
            <Link href="/simamia-app" className={buttonOutline}>
              Tazama tunavyojenga
              <ArrowRight aria-hidden className="h-5 w-5" />
            </Link>
          </div>

          <div className="mt-12 grid gap-10 lg:mt-28 lg:grid-cols-2 lg:gap-20">
            {service.sections.map((s) => (
              <section key={s.heading}>
                <h2 className={heading}>{s.heading}</h2>
                <p className="mt-3 max-w-[56ch] text-[1.0625rem] lg:mt-5 lg:text-lg leading-relaxed text-body">{s.text}</p>
                {s.points && (
                  <ul className="mt-4 grid gap-2 text-[1.0625rem] lg:mt-6 lg:gap-3 lg:text-lg text-ink">
                    {s.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <Check aria-hidden className="mt-1 h-5 w-5 shrink-0 text-simamia" />
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <section className="mt-12 lg:mt-28">
            <h2 className={heading}>Kazi tulizofanya</h2>
            <div className="mt-6 grid gap-x-10 gap-y-6 md:mt-10 md:gap-y-14 md:grid-cols-2">
              {service.work.map((work) => (
                <WorkCard key={work.name} work={work} sizes="(min-width: 768px) 41vw, 120px" />
              ))}
            </div>
          </section>

          <section className="mt-12 lg:mt-28">
            <h2 className={heading}>Maswali yanayoulizwa</h2>
            <dl className="mt-5 lg:mt-8 divide-y divide-navy/15 border-y border-navy/15">
              {service.faqs.map((f) => (
                <div key={f.q} className="grid gap-x-12 gap-y-1.5 py-4 lg:py-6 lg:grid-cols-[1fr_1.4fr]">
                  <dt className="text-lg lg:text-xl font-bold text-ink">{f.q}</dt>
                  <dd className="max-w-[62ch] text-[1.0625rem] lg:text-lg leading-relaxed text-body">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <nav aria-label="Huduma nyingine" className="mt-8 text-[1.0625rem] lg:mt-14 lg:text-lg">
            <h2 className="font-bold text-ink">Huduma nyingine</h2>
            <ul className="mt-2 flex flex-wrap gap-x-8">
              {SERVICES.filter((s) => s !== service).map((s) => (
                <li key={s.slug}>
                  <Link href={servicePath(s)} className={`inline-block py-2 ${link}`}>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
