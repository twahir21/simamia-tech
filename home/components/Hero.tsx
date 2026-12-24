import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa6";
import { BrandLine } from "@/components/BrandLine";
import { Phone } from "@/components/Phone";
import { buttonOutline, buttonPrimary } from "@/components/buttons";
import { START_PROJECT_HREF, WHATSAPP_HREF } from "@/const/contact";
import { ZOOM_LETTER_X } from "@/const/layout";
import { SERVICES, servicePath } from "@/const/services";
import { HeroVisual } from "./HeroVisual";

const [WEBSITES, APPS, SYSTEMS] = SERVICES;
const serviceLink = "font-semibold text-simamia underline decoration-simamia/40 underline-offset-4 hover:decoration-simamia";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-mist">
      <div className="text-sky">
        <BrandLine
          d={`M100 22C82 20 62 40 60 62S${ZOOM_LETTER_X} 78 ${ZOOM_LETTER_X} 100`}
          reveal="hero-line"
          className="max-lg:hidden"
        />
        <BrandLine
          d={`M100 60C70 60 ${ZOOM_LETTER_X} 74 ${ZOOM_LETTER_X} 100`}
          reveal="hero-line"
          className="lg:hidden"
        />
      </div>

      <div className="relative grid items-center gap-14 px-6 pb-24 pt-28 lg:min-h-[max(100svh,46rem)] lg:grid-cols-[1.15fr_1fr] lg:gap-10 md:px-[8%] lg:pb-32">
        <div>
          <h1 className="hero-in font-display text-[clamp(2.6rem,5.6vw,5.25rem)] leading-[1.06] text-balance text-ink">
            Tunajenga mifumo ya{" "}
            <span className="bg-gradient-to-r from-simamia to-chombo bg-clip-text text-transparent">
              biashara za Tanzania.
            </span>
          </h1>
          <p className="hero-in mt-6 max-w-[44ch] text-lg leading-relaxed text-body lg:text-xl" style={{ "--i": 1 } as React.CSSProperties}>
            <Link href={servicePath(APPS)} className={serviceLink}>Programu za simu</Link>,{" "}
            <Link href={servicePath(WEBSITES)} className={serviceLink}>tovuti</Link> na{" "}
            <Link href={servicePath(SYSTEMS)} className={serviceLink}>mifumo ya biashara</Link>, kwa Kiswahili na kwa matumizi ya kila siku.
          </p>
          <div className="hero-in mt-9 flex flex-col gap-3 sm:flex-row" style={{ "--i": 2 } as React.CSSProperties}>
            <a href={START_PROJECT_HREF} className={buttonPrimary}>
              Anza mradi
            </a>
            <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={buttonOutline}>
              <FaWhatsapp aria-hidden className="h-5 w-5" />
              Tuandikie WhatsApp
            </a>
          </div>
        </div>

        <HeroVisual>
          <div className="hero-in w-[52%]" style={{ "--i": 2 } as React.CSSProperties}>
            <Phone
              src="/screens/simamia-kikapu-2026-12.webp"
              alt="Simamia App: kikapu chenye bidhaa tatu na jumla ya mauzo"
              sizes="(min-width: 1024px) 250px, 50vw"
              preload
            />
          </div>
          <div className="hero-in -ml-[7%] mt-[16%] w-[52%]" style={{ "--i": 4 } as React.CSSProperties}>
            <Phone
              src="/screens/simamia-ripoti-2026-12.webp"
              alt="Simamia App: orodha ya ripoti za biashara, ikiwemo faida, stoo na madeni"
              sizes="(min-width: 1024px) 250px, 50vw"
            />
          </div>
        </HeroVisual>
      </div>
    </section>
  );
}
