import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { FinalCtaBand } from "@/components/FinalCtaBand";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ImmersiveBand } from "@/components/ImmersiveBand";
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
        <ImmersiveBand />
        <ProcessSection />
        <GallerySection />
        <FinalCtaBand />
        <ContactSection />
      </main>
      <Footer />
      <MobileCallBar />
    </>
  );
}
