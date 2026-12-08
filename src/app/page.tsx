import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MobileCallBar } from "@/components/MobileCallBar";
import { ServicesSection } from "@/components/ServicesSection";
import { WhyContactSection } from "@/components/WhyContactSection";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <ServicesSection />
        <AboutSection />
        <WhyContactSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
      <MobileCallBar />
    </>
  );
}
