import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SmoothScrollProvider } from "@/components/Scroll";
import { ClientsSection } from "@/home/components/Clients";
import { FounderSection } from "@/home/components/Founder";
import { HeroSection } from "@/home/components/Hero";
import { ProductsSection } from "@/home/components/Products";
import { ZoomSection } from "@/home/components/Zoom";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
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
