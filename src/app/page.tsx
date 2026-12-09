import { AboutSection } from "@/components/AboutSection";
import { AreaAndFaqSection } from "@/components/AreaAndFaqSection";
import { FinalCtaBand } from "@/components/FinalCtaBand";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { InfoStrip } from "@/components/InfoStrip";
import { MobileCallBar } from "@/components/MobileCallBar";
import { ProcessSection } from "@/components/ProcessSection";
import { ServicesSection } from "@/components/ServicesSection";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <InfoStrip />
        <AboutSection />
        <ServicesSection />
        <ProcessSection />
        <GallerySection />
        <AreaAndFaqSection />
        <FinalCtaBand />
      </main>
      <Footer />
      <MobileCallBar />
    </>
  );
}
