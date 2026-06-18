import { SiteProvider } from "@/components/site-provider";
import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { Catalog } from "@/components/sections/catalog";
import { RequestCart } from "@/components/sections/request-cart";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Differentials } from "@/components/sections/differentials";
import { CoverageArea } from "@/components/sections/coverage-area";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <SiteProvider>
      <span id="top" />
      <Header />
      <main className="flex-1">
        <Hero />
        <Catalog />
        <HowItWorks />
        <Differentials />
        <CoverageArea />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <RequestCart />
    </SiteProvider>
  );
}
