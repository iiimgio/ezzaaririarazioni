import type { Metadata } from "next";
import { BUSINESS } from "@/lib/business-data";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCallBar } from "@/components/MobileCallBar";

export const metadata: Metadata = {
  title: "Contatti — Idraulico a Ferrara",
  description:
    "Contatta Ezzaari Riparazioni a Ferrara: telefono 327 090 6000, Via dell'Indipendenza 37, indicazioni stradali e modulo richiesta informazioni.",
};

export default function ContattiPage() {
  return (
    <>
      <Header />
      <main className="flex-1 pt-18 sm:pt-20">
        <section className="border-b border-[#D9DEDA] bg-white py-16 sm:py-22">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-medium tracking-[0.18em] text-[#244A48] uppercase">
              Contatti
            </p>
            <h1
              id="contenuto-principale"
              tabIndex={-1}
              className="mt-4 max-w-3xl text-4xl font-medium text-[#202725] outline-none sm:text-5xl lg:leading-[1.08]"
            >
              Parla direttamente con {BUSINESS.professional}.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#69716D] sm:text-lg">
              Chiama il {BUSINESS.phoneDisplay} per descrivere il tuo intervento
              a {BUSINESS.areaServed} oppure consulta i recapiti e la mappa qui
              sotto.
            </p>
          </div>
        </section>

        <ContactSection standalone />
      </main>
      <Footer />
      <MobileCallBar />
    </>
  );
}
