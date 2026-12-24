import Image from "next/image";
import { ArrowUpRight, Server } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { RailLine } from "@/components/BrandLine";
import { CodePanel } from "@/components/CodePanel";
import { Phone } from "@/components/Phone";
import { buttonOutline, buttonPrimary, buttonRow } from "@/components/buttons";
import { whatsappHref } from "@/const/contact";
import { SALE, SAVE_BUTTON, SAVE_LOCALLY, SCENES, SEND_TO_SERVER, REVENUE_TOTAL } from "@/const/story";
import { StoryProgress } from "@/home/components/StoryProgress";

const PHONE_SIZES = "(min-width: 1024px) 290px, 260px";

interface SceneProps {
  /** 1 to 6. */
  n: number;
  dark?: boolean;
  children: React.ReactNode;
}

/**
 * Text and visual of one scene. Small screens show them in order; on large
 * screens globals.css lays the visuals of all scenes over each other.
 */
function Scene({ n, dark, children }: SceneProps) {
  const { title, text, skill } = SCENES[n - 1];
  return (
    <div className={`scene ${dark ? "scene-dark" : ""}`} style={{ "--n": n } as React.CSSProperties}>
      <div data-scene-text={n} className="scene-text">
        <h2 className="font-display text-[clamp(1.75rem,3.4vw,3.25rem)] leading-[1.1] text-balance">{title}</h2>
        <p className="mt-3 max-w-[36ch] text-[1.0625rem] lg:mt-4 leading-relaxed text-[var(--story-soft)] lg:text-xl">{text}</p>
        <p className="mt-2 font-semibold lg:mt-5 text-[var(--story-accent)]">{skill}</p>
      </div>
      <div data-visual={n} className="scene-visual">
        {children}
      </div>
    </div>
  );
}

const cell = "px-3 py-2 text-left font-normal sm:px-4";

function SaleRecords() {
  return (
    <div className="mb-5 max-lg:-mx-3">
      <table className="w-full overflow-hidden rounded-xl bg-white text-sm text-ink tabular-nums">
        <caption className="pb-2 text-left font-mono text-xs text-white/80 max-lg:px-3">sales</caption>
        <tbody>
          <tr>
            <td className={`${cell} break-all`}>{SALE.number}</td>
            <td className={`${cell} font-bold`}>{SALE.total}</td>
            <td className={cell}>cash</td>
            <td className={cell}>paid</td>
          </tr>
        </tbody>
      </table>
      <div aria-hidden className="ml-8 h-5 w-[3px] bg-sky" />
      <table className="w-full overflow-hidden rounded-xl bg-white text-sm text-ink tabular-nums">
        <caption className="sr-only">sale_items</caption>
        <thead className="font-mono text-xs text-body">
          <tr>
            <th className={cell}>sale_items</th>
            <th className={cell}>qty</th>
            <th className={cell}>price</th>
          </tr>
        </thead>
        <tbody>
          {SALE.items.map((item) => (
            <tr key={item.name} className="border-t border-navy/10">
              <td className={cell}>{item.name}</td>
              <td className={cell}>{item.qty}</td>
              <td className={cell}>{item.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The saved sale leaves the phone and follows the line to the server. */
function Delivery() {
  return (
    <div aria-hidden className="delivery relative mb-5 flex h-20 lg:mb-8 items-center justify-end">
      <div className="delivery-line absolute right-10 h-[3px] bg-sky lg:h-[5px]" />
      <div className="parcel-track absolute left-0 right-[13rem]">
        <div className="w-max rounded-lg bg-white px-3 py-2 text-sm font-bold text-ink tabular-nums shadow-[0_8px_20px_-6px_rgba(2,16,32,0.6)]">
          TSh {SALE.total}
        </div>
      </div>
      <div className="relative flex h-20 w-20 flex-col items-center justify-center gap-1 rounded-xl bg-simamia text-sm font-semibold text-white">
        <Server className="h-7 w-7" />
        Seva
      </div>
    </div>
  );
}

export function StorySection() {
  return (
    <StoryProgress id="story" aria-labelledby="story-title" className="story relative">
      <RailLine className="z-10 text-sky" />

      <div className="px-6 pb-2 pt-23 md:px-[8%] lg:pb-0 lg:pt-32">
        <h1
          id="story-title"
          className="max-w-[17ch] font-display text-[clamp(2.125rem,5.5vw,5rem)] leading-[1.05] text-balance"
        >
          Fuata mauzo moja ndani ya mfumo wetu.
        </h1>
        <p className="mt-4 max-w-[48ch] text-[1.0625rem] lg:mt-6 leading-relaxed text-[var(--story-soft)] lg:text-xl">
          Haya ni mauzo ya TSh 5,300 kwenye Simamia App. Tazama kinachotokea baada ya muuzaji kubonyeza kitufe.
        </p>
      </div>

      <div className="scenes">
        <Scene n={1}>
          <div className="stage-phone">
            <Phone
              src="/screens/simamia-kikapu-2026-12.webp"
              alt="Kikapu kwenye Simamia App: Mchele 1kg, Sukari 1kg na Azam, jumla TSh 5,300, na kitufe cha Hifadhi"
              sizes={PHONE_SIZES}
            >
              <span aria-hidden className="press absolute left-[3.6%] top-[92.1%] h-[6.6%] w-[92.8%] rounded-lg" />
            </Phone>
          </div>
        </Scene>

        <Scene n={2} dark>
          <div className="stage-panel">
            <CodePanel excerpt={SAVE_BUTTON} />
          </div>
        </Scene>

        <Scene n={3} dark>
          <div className="stage-panel">
            <SaleRecords />
            <CodePanel excerpt={SAVE_LOCALLY} />
          </div>
        </Scene>

        <Scene n={4} dark>
          <div className="stage-panel">
            <Delivery />
            <CodePanel excerpt={SEND_TO_SERVER} />
          </div>
        </Scene>

        <Scene n={5}>
          <div className="stage-phone">
            <Phone
              src="/screens/simamia-historia-2026-12.webp"
              alt="Historia ya mauzo kwenye Simamia App: jumla ya mapato ni TSh 549,700, na mauzo yamepangwa kwa siku"
              sizes={PHONE_SIZES}
            >
              <span aria-hidden className="press absolute left-[3.6%] top-[13.3%] h-[10.1%] w-[46.3%] rounded-xl" />
            </Phone>
          </div>
          <div className="stage-panel">
            <CodePanel excerpt={REVENUE_TOTAL}>
              <p className="flex justify-between border-t border-white/15 px-3 py-3 font-mono text-sm sm:px-4">
                totalRevenue <strong>549700</strong>
              </p>
            </CodePanel>
          </div>
        </Scene>

        <Scene n={6}>
          <div className="stage-wide">
            <div className="overflow-hidden rounded-xl border border-navy/20 bg-white shadow-[0_24px_48px_-16px_rgba(6,33,61,0.45)]">
              <p className="border-b border-navy/15 bg-white px-4 py-2 text-sm text-body">simamia.co.tz</p>
              <Image
                src="/screens/simamia-tovuti.webp"
                alt="Ukurasa wa mwanzo wa simamia.co.tz kwenye skrini kubwa"
                width={1440}
                height={900}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-auto w-full"
              />
            </div>
          </div>
        </Scene>
      </div>

      <div className="px-6 pb-12 pt-4 md:px-[8%] lg:pb-36 lg:pt-24">
        <h2 className="max-w-[20ch] font-display text-[clamp(1.875rem,4.5vw,4rem)] leading-[1.08] text-balance">
          Unataka mfumo kama huu kwa biashara yako?
        </h2>
        <div className={`mt-6 lg:mt-8 ${buttonRow}`}>
          <a
            href={whatsappHref("Habari, nimeona tovuti yenu. Nahitaji mfumo kwa ajili ya biashara yangu.")}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonPrimary}
          >
            <FaWhatsapp aria-hidden className="h-5 w-5" />
            Tuambie kuhusu biashara yako
          </a>
          <a href="https://simamia.co.tz" target="_blank" rel="noopener noreferrer" className={buttonOutline}>
            Fungua simamia.co.tz
            <ArrowUpRight aria-hidden className="h-5 w-5" />
          </a>
        </div>
      </div>
    </StoryProgress>
  );
}
