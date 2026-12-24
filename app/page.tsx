import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { SmoothScrollProvider } from "@/components/Scroll";
import { COMPANY_NAME } from "@/const/company";
import { COMPANY_IMAGE, COMPANY_JSON_LD, pageMetadata } from "@/const/seo";
import { ClientsSection } from "@/home/components/Clients";
import { FounderSection } from "@/home/components/Founder";
import { HeroSection } from "@/home/components/Hero";
import { ProductsSection } from "@/home/components/Products";
import { ZoomSection } from "@/home/components/Zoom";

export const metadata: Metadata = pageMetadata({
  title: `${COMPANY_NAME} | Programu za simu, tovuti na mifumo ya biashara Tanzania`,
  description:
    "Simamia Tech Solution ni kampuni ya teknolojia Dar es Salaam. Tunajenga programu za simu, tovuti na mifumo ya biashara. Watengenezaji wa Simamia App na Simamia Chombo.",
  path: "/",
  image: COMPANY_IMAGE,
});

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <JsonLd data={COMPANY_JSON_LD} />
      <Navbar />
      <main>
        <HeroSection />
        <ZoomSection />
        <ProductsSection />
        <ClientsSection />
        <FounderSection />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
