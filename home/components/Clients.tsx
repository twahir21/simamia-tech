import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { BrandLine } from "@/components/BrandLine";
import { buttonPrimary } from "@/components/buttons";
import { CLIENT_WORK } from "@/const/clients";

const [FEATURED, ...OTHERS] = CLIENT_WORK;

type Work = (typeof CLIENT_WORK)[number];

const largeFrame = "rounded-2xl shadow-[0_24px_48px_-24px_rgba(6,33,61,0.35)]";
const cardFrame = "rounded-lg md:rounded-2xl md:shadow-[0_24px_48px_-24px_rgba(6,33,61,0.35)]";

function Screenshot({ work, sizes, className }: { work: Work; sizes: string; className: string }) {
  return (
    <div className={`rise overflow-hidden border border-navy/15 ${className}`}>
      <Image
        src={work.image}
        alt={`Ukurasa wa mwanzo wa tovuti ya ${work.name}`}
        width={1440}
        height={900}
        sizes={sizes}
        className="h-auto w-full"
      />
    </div>
  );
}

/** Phones: a compact row, screenshot beside the name. From md: a card, screenshot on top. */
export function WorkCard({ work, sizes, className = "" }: { work: Work; sizes: string; className?: string }) {
  return (
    <article className={`work-card group relative max-md:grid max-md:grid-cols-[7.5rem_1fr] max-[359px]:grid-cols-[5.5rem_1fr]! max-md:items-center max-md:gap-x-4 ${className}`}>
      <Screenshot work={work} sizes={sizes} className={cardFrame} />
      <div>
        <h3 className="text-[1.0625rem] leading-snug font-bold text-ink md:mt-6 md:text-2xl md:leading-8">
          {/* The link covers the whole article. */}
          <a
            href={work.href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 after:absolute after:inset-0 group-hover:text-simamia group-hover:underline"
          >
            {work.name.split(" ").slice(0, -1).join(" ")}{" "}
            {/* Keeps the arrow on the same line as the last word. */}
            <span className="whitespace-nowrap">
              {work.name.split(" ").at(-1)}
              <ArrowUpRight aria-hidden className="ml-1 inline h-4 w-4 text-simamia md:ml-1.5 md:h-5 md:w-5" />
            </span>
          </a>
        </h3>
        <p className="mt-1 max-w-[42ch] text-[0.9375rem] leading-normal text-body md:mt-2 md:text-lg md:leading-relaxed">{work.description}</p>
      </div>
    </article>
  );
}

export function ClientsSection() {
  return (
    <section id="clients" className="relative bg-white px-6 py-12 md:px-[8%] lg:pb-52 lg:pt-36">
      <div className="text-sky">
        {/* The line crosses to the right below the last row of work. */}
        <BrandLine d="M4 0V88C4 94 8 96 20 96H84C93 96 96 97 96 100" className="max-lg:hidden" />
      </div>

      <div className="relative">
        <h2 className="font-display text-[2rem] lg:text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.08] text-ink">Kazi za wateja</h2>
        <p className="mt-3 max-w-[50ch] text-[1.0625rem] lg:mt-4 lg:text-lg leading-relaxed text-body">
          Mbali na bidhaa zetu, tunajenga pia kwa ajili ya taasisi na biashara nyingine.
        </p>

        <article className="mt-6 grid items-center gap-5 lg:mt-16 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <Screenshot work={FEATURED} sizes="(min-width: 1024px) 52vw, 100vw" className={largeFrame} />
          <div>
            <h3 className="text-2xl font-bold lg:text-3xl text-ink">{FEATURED.name}</h3>
            <p className="mt-2 max-w-[38ch] text-[1.0625rem] lg:mt-4 lg:text-lg leading-relaxed text-body">{FEATURED.description}</p>
            <a href={FEATURED.href} target="_blank" rel="noopener noreferrer" className={`mt-4 max-sm:w-full lg:mt-7 ${buttonPrimary}`}>
              Tembelea tovuti
              <ArrowUpRight aria-hidden className="h-5 w-5" />
            </a>
          </div>
        </article>

        {/* Phones: a list. Larger screens: a row of two, then a row of three. */}
        <div className="mt-8 grid gap-6 md:mt-12 md:grid-cols-6 md:gap-y-10 lg:mt-24 lg:gap-x-10 lg:gap-y-20">
          {OTHERS.map((work, i) => (
            <WorkCard
              key={work.name}
              work={work}
              sizes={i < 2 ? "(min-width: 768px) 41vw, 120px" : "(min-width: 768px) 27vw, 120px"}
              className={i < 2 ? "md:col-span-3" : "md:col-span-2"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
