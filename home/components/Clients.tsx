import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { BrandLine, RAIL } from "@/components/BrandLine";
import { buttonPrimary } from "@/components/buttons";
import { CLIENT_WORK } from "@/const/clients";

const [FEATURED, ...OTHERS] = CLIENT_WORK;

type Work = (typeof CLIENT_WORK)[number];

function Screenshot({ work, sizes }: { work: Work; sizes: string }) {
  return (
    <div className="rise overflow-hidden rounded-2xl border border-navy/15 shadow-[0_24px_48px_-24px_rgba(6,33,61,0.35)]">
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

export function WorkCard({ work, sizes, className = "" }: { work: Work; sizes: string; className?: string }) {
  return (
    <article className={`group relative ${className}`}>
      <Screenshot work={work} sizes={sizes} />
      <h3 className="mt-6 text-2xl font-bold text-ink">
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
            <ArrowUpRight aria-hidden className="ml-1.5 inline h-5 w-5 text-simamia" />
          </span>
        </a>
      </h3>
      <p className="mt-2 max-w-[42ch] text-lg leading-relaxed text-body">{work.description}</p>
    </article>
  );
}

export function ClientsSection() {
  return (
    <section id="clients" className="relative bg-white px-6 py-24 md:px-[8%] lg:pb-52 lg:pt-36">
      <div className="text-sky">
        {/* The line crosses to the right below the last row of work. */}
        <BrandLine d="M4 0V88C4 94 8 96 20 96H84C93 96 96 97 96 100" className="max-lg:hidden" />
        <BrandLine d={`M${RAIL.small} 0V100`} className="lg:hidden" />
      </div>

      <div className="relative">
        <h2 className="font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.08] text-ink">Kazi za wateja</h2>
        <p className="mt-4 max-w-[50ch] text-lg leading-relaxed text-body">
          Mbali na bidhaa zetu, tunajenga pia kwa ajili ya taasisi na biashara nyingine.
        </p>

        <article className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <Screenshot work={FEATURED} sizes="(min-width: 1024px) 52vw, 100vw" />
          <div>
            <h3 className="text-3xl font-bold text-ink">{FEATURED.name}</h3>
            <p className="mt-4 max-w-[38ch] text-lg leading-relaxed text-body">{FEATURED.description}</p>
            <a href={FEATURED.href} target="_blank" rel="noopener noreferrer" className={`mt-7 ${buttonPrimary}`}>
              Tembelea tovuti
              <ArrowUpRight aria-hidden className="h-5 w-5" />
            </a>
          </div>
        </article>

        {/* Large screens: a row of two, then a row of three. */}
        <div className="mt-16 grid gap-x-8 gap-y-14 lg:mt-24 lg:grid-cols-6 lg:gap-x-10 lg:gap-y-20">
          {OTHERS.map((work, i) => (
            <WorkCard
              key={work.name}
              work={work}
              sizes={i < 2 ? "(min-width: 1024px) 41vw, 100vw" : "(min-width: 1024px) 27vw, 100vw"}
              className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
