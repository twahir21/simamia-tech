import Image from "next/image";
import Link from "next/link";
import { BrandLine, RAIL } from "@/components/BrandLine";
import { buttonOutline } from "@/components/buttons";
import { COMPANY_NAME } from "@/const/company";
import { FOUNDER } from "@/const/founder";

export function FounderSection() {
  return (
    <section id="founder" className="relative bg-mist px-6 py-24 md:px-[8%] lg:pb-48 lg:pt-32">
      <div className="text-sky">
        <BrandLine d="M96 0V58C96 80 90 86 72 86H26C10 86 4 90 4 100" className="max-lg:hidden" />
        <BrandLine d={`M${RAIL.small} 0V100`} className="lg:hidden" />
      </div>

      <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_auto] lg:justify-between lg:gap-20">
        <div>
          <h2 className="font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.08] text-ink">{FOUNDER.name}</h2>
          <p className="mt-3 text-lg font-semibold text-simamia">
            {FOUNDER.role}, anajulikana pia kama {FOUNDER.alias}
          </p>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-body">
            Nilianzisha {COMPANY_NAME} ili kujenga programu ambazo biashara za Tanzania zinaweza kuzitegemea kila
            siku. Ukitupa kazi, unazungumza moja kwa moja na mhandisi anayehusika na mfumo wako.
          </p>
          <Link href="/founder" className={`mt-8 ${buttonOutline}`}>
            Mfahamu mwanzilishi
          </Link>
        </div>
        <Image
          src={FOUNDER.photo}
          alt={`Picha ya ${FOUNDER.name}`}
          width={1000}
          height={1052}
          sizes="320px"
          className="rise order-first h-auto w-full max-w-[15rem] rounded-2xl ring-1 ring-navy/15 lg:order-none lg:max-w-[20rem]"
        />
      </div>
    </section>
  );
}
