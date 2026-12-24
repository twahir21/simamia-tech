import Image from "next/image";
import Link from "next/link";
import { BrandLine } from "@/components/BrandLine";
import { buttonOutline } from "@/components/buttons";
import { COMPANY_NAME } from "@/const/company";
import { FOUNDER } from "@/const/founder";

export function FounderSection() {
  return (
    <section id="founder" className="relative bg-mist px-6 py-12 md:px-[8%] lg:pb-48 lg:pt-32">
      <div className="text-sky">
        <BrandLine d="M96 0V58C96 80 90 86 72 86H26C10 86 4 90 4 100" className="max-lg:hidden" />
      </div>

      <div className="relative grid grid-cols-[auto_1fr] items-center gap-x-5 lg:grid-cols-[1.4fr_auto] lg:justify-between lg:gap-20">
        {/* Small screens: the photo stands beside the name, the rest below both. */}
        <div className="max-lg:contents">
          <div>
            <h2 className="font-display text-[1.75rem] leading-[1.08] text-ink lg:text-[clamp(2.25rem,4.5vw,4rem)]">
              {FOUNDER.name}
            </h2>
            <p className="mt-2 font-semibold text-simamia lg:mt-3 lg:text-lg">
              {FOUNDER.role}, anajulikana pia kama {FOUNDER.alias}
            </p>
          </div>
          <p className="mt-5 max-w-[52ch] lg:mt-6 text-[1.0625rem] max-lg:col-span-2 lg:text-lg leading-relaxed text-body">
            Nilianzisha {COMPANY_NAME} ili kujenga programu ambazo biashara za Tanzania zinaweza kuzitegemea kila
            siku. Ukitupa kazi, unazungumza moja kwa moja na mhandisi anayehusika na mfumo wako.
          </p>
          <Link href="/founder" className={`mt-5 max-lg:col-span-2 sm:max-lg:justify-self-start lg:mt-8 ${buttonOutline}`}>
            Mfahamu mwanzilishi
          </Link>
        </div>
        <Image
          src={FOUNDER.photo}
          alt={`Picha ya ${FOUNDER.name}`}
          width={1000}
          height={1052}
          sizes="320px"
          className="rise order-first h-auto w-28 rounded-2xl ring-1 ring-navy/15 lg:order-none lg:w-full lg:max-w-[20rem]"
        />
      </div>
    </section>
  );
}
