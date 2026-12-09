import type { Metadata } from "next";
import { BUSINESS, SITE_URL } from "@/lib/business-data";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCallBar } from "@/components/MobileCallBar";

export const metadata: Metadata = {
  title: "Contatti — Idraulico a Ferrara",
  description:
    "Contatta Ezzaari Riparazioni a Ferrara: telefono 327 090 6000, email aezzaari90@gmail.com, Via dell'Indipendenza 37, mappa e richiesta informazioni.",
  alternates: {
    canonical: `${SITE_URL}/contatti`,
  },
};

export default function ContattiPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="border-b border-[#E3E7E4] bg-white py-16 sm:py-22">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-[#8CAEB1]" />
              <p className="text-xs font-semibold tracking-[0.08em] text-[#285965] uppercase">
                Contatti
              </p>
            </div>
            <h1
              id="contenuto-principale"
              tabIndex={-1}
              className="mt-4 max-w-3xl text-3xl font-extrabold text-[#202827] outline-none sm:text-5xl lg:leading-[1.08]"
            >
              Parla direttamente con {BUSINESS.professional}.
            </h1>
            <p className="mt-4 max-w-2xl text-base font-normal leading-[1.65] text-[#777F7D] sm:text-lg">
              Chiama il {BUSINESS.phoneDisplay} per descrivere il tuo intervento
              a {BUSINESS.areaServed}, consulta la mappa della sede oppure
              prepara una richiesta scritta qui sotto.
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
