import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SmoothScrollProvider } from "@/components/Scroll";
import { COMPANY_NAME } from "@/const/company";
import { COMPANY_IMAGE, pageMetadata } from "@/const/seo";
import { StorySection } from "@/home/components/Story";

export const metadata: Metadata = pageMetadata({
  title: `Simamia App: safari ya mauzo moja | ${COMPANY_NAME}`,
  description:
    "Fuata mauzo moja ndani ya Simamia App, kuanzia kitufe cha muuzaji hadi database, seva na ripoti ya mwenye duka.",
  path: "/simamia-app",
  image: COMPANY_IMAGE,
});

export default function SimamiaAppPage() {
  return (
    <SmoothScrollProvider>
      <Navbar />
      <main>
        <StorySection />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
