import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { RailLine } from "@/components/BrandLine";
import { Phone } from "@/components/Phone";
import { buttonGhost, buttonLight, buttonRow } from "@/components/buttons";
import { WHATSAPP_HREF } from "@/const/contact";
import { PRODUCTS, productPath, type Product } from "@/const/products";

const [APP, CHOMBO, NYUMBA, SKULI, VIKOBA, KAZI, FOLENI, FUNDI, JENGO] = PRODUCTS;

/** Small screens: the icon stands beside the name and status. Large: above them. */
const heading = "max-lg:flex max-lg:items-center max-lg:gap-4";

/** The white ring keeps an icon visible on a background of its own colour. */
function ProductIcon({ product }: { product: Product }) {
  return (
    <Image
      src={product.logo}
      alt=""
      width={96}
      height={96}
      className="h-14 w-14 shrink-0 rounded-[22%] ring-2 ring-white/80 lg:mb-6 lg:h-24 lg:w-24"
    />
  );
}

function ChapterText({ product, children }: { product: Product; children: React.ReactNode }) {
  return (
    <div>
      <div className={heading}>
        <ProductIcon product={product} />
        <div>
          <h3 className="font-display text-[1.75rem] leading-[1.1] lg:text-[clamp(2.5rem,5.5vw,5rem)] lg:leading-[1.04]">
            {product.name}
          </h3>
          <p className="mt-1 font-semibold lg:mt-4 lg:text-lg">{product.status}</p>
        </div>
      </div>
      <p className="mt-4 max-w-[42ch] text-[1.0625rem] leading-relaxed lg:mt-5 lg:text-xl">{product.description}</p>
      <div className="mt-5 lg:mt-8">{children}</div>
    </div>
  );
}

function ProductLink({ href, className = buttonLight, children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <ArrowUpRight aria-hidden className="h-5 w-5" />
    </a>
  );
}

const chapter =
  "chapter relative grid items-center overflow-hidden px-6 md:px-[8%] lg:h-svh lg:min-h-[42rem] lg:gap-16 lg:pb-12 lg:pt-24";

/** Small screens: a button of a planned product is a plain link. */
const plannedLink = "max-lg:border-0! max-lg:bg-transparent! max-lg:px-0! max-lg:text-simamia!";

interface PlannedChapterProps {
  product: Product;
  background: string;
  question: string;
  action: string;
}

/**
 * A product without screens on this page: it links to its demo and asks future
 * customers to talk to us.
 * Small screens show these as a plain light list, so that the two products with
 * something to show stand out.
 */
function PlannedChapter({ product, background, question, action }: PlannedChapterProps) {
  return (
    <article className={`${chapter} chapter-planned gap-3 py-6 max-lg:bg-mist max-lg:text-ink max-lg:not-last:after:absolute max-lg:not-last:after:inset-x-6 max-lg:not-last:after:bottom-0 max-lg:not-last:after:h-px max-lg:not-last:after:bg-navy/15 md:max-lg:not-last:after:inset-x-[8%] ${background} lg:grid-cols-[1.2fr_1fr]`}>
      <RailLine reveal="" className="text-white/60 max-lg:hidden" />
      <div className={heading}>
        <ProductIcon product={product} />
        <div>
          <h3 className="font-display text-2xl leading-[1.1] lg:text-[clamp(2.5rem,7.5vw,7rem)] lg:leading-[1.02]">
            {product.name}
          </h3>
          <p className="mt-1 font-semibold max-lg:text-body lg:mt-4 lg:text-lg">{product.status}</p>
        </div>
      </div>
      <div className="max-w-[42ch] text-[1.0625rem] leading-relaxed lg:text-xl">
        <p>{product.description}</p>
        {/* Small screens: the link below asks the same thing. */}
        <p className="mt-4 max-lg:hidden">{question}</p>
        <div className="mt-1 flex flex-wrap gap-x-6 max-lg:-mb-2 lg:mt-8 lg:gap-3">
          <Link href={productPath(product)} className={`${plannedLink} ${buttonLight}`}>
            Jaribu simu ya mfano
            <ArrowRight aria-hidden className="h-5 w-5" />
          </Link>
          <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={`${plannedLink} ${buttonGhost}`}>
            <FaWhatsapp aria-hidden className="h-5 w-5" />
            {action}
          </a>
        </div>
      </div>
    </article>
  );
}

export function ProductsSection() {
  return (
    <section id="products" aria-labelledby="products-title" className="on-colour relative text-white lg:scroll-mt-0!">
      <h2 id="products-title" className="sr-only">
        Bidhaa zetu
      </h2>

      <article className={`${chapter} gap-7 bg-simamia pt-10 lg:grid-cols-[1fr_1fr]`}>
        <RailLine reveal="" className="text-white/60 max-lg:hidden" />
        <ChapterText product={APP}>
          <div className={buttonRow}>
            <Link href={productPath(APP)} className={buttonLight}>
              Tazama inavyofanya kazi
              <ArrowRight aria-hidden className="h-5 w-5" />
            </Link>
            <ProductLink href={APP.href!} className={buttonGhost}>
              Fungua simamia.co.tz
            </ProductLink>
          </div>
        </ChapterText>
        <div className="flex items-start justify-center gap-4 max-lg:h-56 sm:max-lg:h-80 lg:gap-8">
          <div className="drift w-[46%] max-w-[17rem]" style={{ "--drift": "1.5rem" } as React.CSSProperties}>
            <Phone
              src="/screens/simamia-historia-2026-12.webp"
              alt="Simamia App: historia ya mauzo na jumla ya mapato"
              sizes="(min-width: 1024px) 272px, 45vw"
            />
          </div>
          <div className="drift mt-10 w-[46%] lg:mt-16 max-w-[17rem]" style={{ "--drift": "3.5rem" } as React.CSSProperties}>
            <Phone
              src="/screens/simamia-kikapu-2026-12.webp"
              alt="Simamia App: kikapu cha mauzo"
              sizes="(min-width: 1024px) 272px, 45vw"
            />
          </div>
        </div>
      </article>

      <article className={`${chapter} gap-7 bg-chombo py-10 lg:grid-cols-[1fr_1.25fr]`}>
        <RailLine reveal="" className="text-white/60 max-lg:hidden" />
        <ChapterText product={CHOMBO}>
          <div className={buttonRow}>
            <Link href={productPath(CHOMBO)} className={buttonLight}>
              Jaribu simu ya mfano
              <ArrowRight aria-hidden className="h-5 w-5" />
            </Link>
            <ProductLink href={CHOMBO.href!} className={buttonGhost}>
              Fungua chombo.simamia.co.tz
            </ProductLink>
          </div>
        </ChapterText>
        <figure className="-mr-6 md:-mr-[calc(8vw+2rem)]">
          <Image
            src="/screens/chombo.webp"
            alt="Simamia Chombo: muhtasari wa vyombo, mikataba na hali ya malipo ya kila mteja"
            width={1311}
            height={874}
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="h-auto w-full rounded-l-2xl shadow-[0_24px_60px_-16px_rgba(2,40,35,0.6)]"
          />
          <figcaption className="mt-3 text-sm lg:mt-4">Mfano wa skrini. Takwimu ni za maonyesho tu.</figcaption>
        </figure>
      </article>

      <PlannedChapter
        product={NYUMBA}
        background="lg:bg-nyumba"
        question="Una wapangaji? Tuambie unavyofuatilia kodi kwa sasa."
        action="Tuambie kuhusu nyumba zako"
      />
      <PlannedChapter
        product={SKULI}
        background="lg:bg-skuli"
        question="Unaendesha shule? Tuambie kinachokusumbua zaidi sasa hivi, kabla hatujaanza kujenga."
        action="Tuambie mahitaji ya shule yako"
      />
      <PlannedChapter
        product={VIKOBA}
        background="lg:bg-vikoba"
        question="Uko kwenye kikoba? Tuambie mnavyotunza daftari lenu na wapi makosa hutokea."
        action="Tuambie kuhusu kikoba chako"
      />
      <PlannedChapter
        product={KAZI}
        background="lg:bg-kazi"
        question="Unahitaji wafanyakazi wa siku au wa zamu? Tuambie unavyowapata kwa sasa."
        action="Tuambie kuhusu biashara yako"
      />
      <PlannedChapter
        product={FOLENI}
        background="lg:bg-foleni"
        question="Wateja wako wanasubiri kwenye foleni? Tuambie mnavyowaita kwa sasa."
        action="Tuambie kuhusu foleni yako"
      />
      <PlannedChapter
        product={FUNDI}
        background="lg:bg-fundi"
        question="Wewe ni fundi, au unatafuta fundi mara kwa mara? Tuambie mnavyokubaliana bei kwa sasa."
        action="Tuambie kuhusu kazi zako"
      />
      <PlannedChapter
        product={JENGO}
        background="lg:bg-jengo"
        question="Unajenga ukiwa mbali? Tuambie unavyofuatilia pesa na vifaa kwa sasa."
        action="Tuambie kuhusu ujenzi wako"
      />
    </section>
  );
}
