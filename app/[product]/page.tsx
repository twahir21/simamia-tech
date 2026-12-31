import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { RailLine } from "@/components/BrandLine";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { SmoothScrollProvider } from "@/components/Scroll";
import { buttonGhost, buttonLight, buttonPrimary, buttonRow } from "@/components/buttons";
import { ProductDemo } from "@/components/demo/ProductDemo";
import { COMPANY_NAME } from "@/const/company";
import { whatsappHref } from "@/const/contact";
import { PRODUCT_PAGES } from "@/const/productPages";
import { PRODUCTS, productPath } from "@/const/products";
import { COMPANY_IMAGE, pageMetadata, productJsonLd } from "@/const/seo";

interface Props {
  params: Promise<{ product: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCT_PAGES.map((p) => ({ product: p.product.slug }));
}

async function findPage({ params }: Props) {
  const { product } = await params;
  return PRODUCT_PAGES.find((p) => p.product.slug === product) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { product, description } = await findPage(props);
  return pageMetadata({
    title: `${product.name}: jaribu simu ya mfano | ${COMPANY_NAME}`,
    description,
    path: productPath(product),
    image: COMPANY_IMAGE,
  });
}

export default async function ProductPage(props: Props) {
  const { product, tint, heading, tasks, features, limit, action, whatsapp } = await findPage(props);

  return (
    <SmoothScrollProvider>
      <JsonLd data={productJsonLd(product)} />
      <Navbar />
      <main className={tint}>
        <div className="on-colour relative bg-(--product) text-white">
          <RailLine reveal="" className="text-white/60 max-lg:hidden" />
          <div className="relative grid gap-8 px-6 pb-12 pt-22 md:px-[8%] lg:grid-cols-[1.2fr_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-12 lg:pb-20 lg:pt-28">
            <div>
              <nav aria-label="Ulipo">
                <Link href="/" className="underline-offset-4 hover:underline">
                  Mwanzo
                </Link>{" "}
                / <span aria-current="page">{product.name}</span>
              </nav>
              <div className="mt-5 flex items-center gap-4 lg:mt-8">
                <Image src={product.logo} alt="" width={64} height={64} className="h-14 w-14 rounded-[22%] ring-2 ring-white/80 lg:h-16 lg:w-16" />
                <div>
                  <p className="font-display text-xl lg:text-2xl">{product.name}</p>
                  <p className="font-semibold">{product.status}</p>
                </div>
              </div>
              <h1 className="mt-5 max-w-[16ch] font-display text-[clamp(2.125rem,4.6vw,4.25rem)] leading-[1.06] text-balance lg:mt-7">{heading}</h1>
              <p className="mt-4 max-w-[48ch] text-[1.0625rem] leading-relaxed lg:mt-6 lg:text-xl">{product.description}</p>
              <div className={`mt-6 lg:mt-8 ${buttonRow}`}>
                <a href={whatsappHref(whatsapp)} target="_blank" rel="noopener noreferrer" className={buttonLight}>
                  <FaWhatsapp aria-hidden className="h-5 w-5" />
                  {action}
                </a>
                {product.href && (
                  <a href={product.href} target="_blank" rel="noopener noreferrer" className={buttonGhost}>
                    Fungua {new URL(product.href).host}
                    <ArrowUpRight aria-hidden className="h-5 w-5" />
                  </a>
                )}
              </div>
            </div>
            <ProductDemo product={product} tasks={tasks} />
          </div>
        </div>

        <div className="relative bg-white">
          <RailLine className="text-sky" />
          <div className="relative px-6 py-12 md:px-[8%] lg:py-28">
            <div className="grid gap-9 lg:grid-cols-3 lg:gap-14">
              {features.map((f) => (
                <section key={f.heading}>
                  <h2 className="font-display text-[1.625rem] leading-[1.15] text-balance text-(--product) lg:text-[2rem]">{f.heading}</h2>
                  <p className="mt-3 max-w-[44ch] text-[1.0625rem] leading-relaxed text-body lg:text-lg">{f.text}</p>
                </section>
              ))}
            </div>
            <p className="mt-10 max-w-[62ch] border-t border-navy/15 pt-6 text-[1.0625rem] leading-relaxed text-ink lg:mt-16 lg:pt-8 lg:text-xl">{limit}</p>
            <a href={whatsappHref(whatsapp)} target="_blank" rel="noopener noreferrer" className={`mt-6 ${buttonPrimary}`}>
              <FaWhatsapp aria-hidden className="h-5 w-5" />
              {action}
            </a>

            <nav aria-label="Bidhaa nyingine" className="mt-12 text-[1.0625rem] lg:mt-20 lg:text-lg">
              <h2 className="font-bold text-ink">Bidhaa nyingine</h2>
              <ul className="mt-2 grid grid-cols-2 gap-x-6 sm:flex sm:flex-wrap sm:gap-x-8">
                {PRODUCTS.filter((p) => p !== product).map((p) => (
                  <li key={p.slug}>
                    <Link href={productPath(p)} className="inline-block py-2 text-simamia underline-offset-4 hover:underline">
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
