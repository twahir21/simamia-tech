import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { RailLine } from "@/components/BrandLine";
import { Phone } from "@/components/Phone";
import { buttonGhost, buttonLight } from "@/components/buttons";
import { WHATSAPP_HREF } from "@/const/contact";
import { PRODUCTS, type Product } from "@/const/products";

const [APP, CHOMBO, NYUMBA, SKULI, VIKOBA] = PRODUCTS;

/** The white ring keeps an icon visible on a background of its own colour. */
function ProductIcon({ product }: { product: Product }) {
  return (
    <Image
      src={product.logo}
      alt=""
      width={96}
      height={96}
      className="mb-6 h-20 w-20 rounded-[22%] ring-2 ring-white/80 lg:h-24 lg:w-24"
    />
  );
}

function ChapterText({ product, children }: { product: Product; children: React.ReactNode }) {
  return (
    <div>
      <ProductIcon product={product} />
      <h3 className="font-display text-[clamp(2.5rem,5.5vw,5rem)] leading-[1.04]">{product.name}</h3>
      <p className="mt-4 text-lg font-semibold">{product.status}</p>
      <p className="mt-5 max-w-[42ch] text-lg leading-relaxed lg:text-xl">{product.description}</p>
      <div className="mt-8">{children}</div>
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
  "chapter relative grid items-center gap-12 overflow-hidden px-6 py-24 lg:h-svh lg:min-h-[42rem] lg:gap-16 md:px-[8%] lg:pb-12 lg:pt-24";

interface PlannedChapterProps {
  product: Product;
  background: string;
  question: string;
  action: string;
}

/** A product with nothing to show yet: it asks future customers to talk to us. */
function PlannedChapter({ product, background, question, action }: PlannedChapterProps) {
  return (
    <article className={`${chapter} ${background} lg:grid-cols-[1.2fr_1fr]`}>
      <RailLine reveal="" className="text-white/60" />
      <div>
        <ProductIcon product={product} />
        <h3 className="font-display text-[clamp(2.5rem,7.5vw,7rem)] leading-[1.02]">{product.name}</h3>
        <p className="mt-4 text-lg font-semibold">{product.status}</p>
      </div>
      <div className="max-w-[42ch] text-lg leading-relaxed lg:text-xl">
        <p>{product.description}</p>
        <p className="mt-4">{question}</p>
        <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={`mt-8 ${buttonLight}`}>
          <FaWhatsapp aria-hidden className="h-5 w-5" />
          {action}
        </a>
      </div>
    </article>
  );
}

export function ProductsSection() {
  return (
    <section id="products" aria-labelledby="products-title" className="on-colour relative scroll-mt-0! text-white">
      <h2 id="products-title" className="sr-only">
        Bidhaa zetu
      </h2>

      <article className={`${chapter} bg-simamia lg:grid-cols-[1fr_1fr]`}>
        <RailLine reveal="" className="text-white/60" />
        <ChapterText product={APP}>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/simamia-app" className={buttonLight}>
              Tazama inavyofanya kazi
              <ArrowRight aria-hidden className="h-5 w-5" />
            </Link>
            <ProductLink href={APP.href!} className={buttonGhost}>
              Fungua simamia.co.tz
            </ProductLink>
          </div>
        </ChapterText>
        <div className="flex items-start justify-center gap-4 lg:gap-8">
          <div className="drift w-[46%] max-w-[17rem]" style={{ "--drift": "1.5rem" } as React.CSSProperties}>
            <Phone
              src="/screens/simamia-historia-2026-12.webp"
              alt="Simamia App: historia ya mauzo na jumla ya mapato"
              sizes="(min-width: 1024px) 272px, 45vw"
            />
          </div>
          <div className="drift mt-16 w-[46%] max-w-[17rem]" style={{ "--drift": "3.5rem" } as React.CSSProperties}>
            <Phone
              src="/screens/simamia-kikapu-2026-12.webp"
              alt="Simamia App: kikapu cha mauzo"
              sizes="(min-width: 1024px) 272px, 45vw"
            />
          </div>
        </div>
      </article>

      <article className={`${chapter} bg-chombo lg:grid-cols-[1fr_1.25fr]`}>
        <RailLine reveal="" className="text-white/60" />
        <ChapterText product={CHOMBO}>
          <ProductLink href={CHOMBO.href!}>Tazama Simamia Chombo</ProductLink>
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
          <figcaption className="mt-4 text-sm">Mfano wa skrini. Takwimu ni za maonyesho tu.</figcaption>
        </figure>
      </article>

      <PlannedChapter
        product={NYUMBA}
        background="bg-nyumba"
        question="Una wapangaji? Tuambie unavyofuatilia kodi kwa sasa."
        action="Tuambie kuhusu nyumba zako"
      />
      <PlannedChapter
        product={SKULI}
        background="bg-skuli"
        question="Unaendesha shule? Tuambie kinachokusumbua zaidi sasa hivi, kabla hatujaanza kujenga."
        action="Tuambie mahitaji ya shule yako"
      />
      <PlannedChapter
        product={VIKOBA}
        background="bg-vikoba"
        question="Uko kwenye kikoba? Tuambie mnavyotunza daftari lenu na wapi makosa hutokea."
        action="Tuambie kuhusu kikoba chako"
      />
    </section>
  );
}
