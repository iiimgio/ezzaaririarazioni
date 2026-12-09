import type { Metadata } from "next";
import { BUSINESS, SITE_URL } from "@/lib/business-data";
import { FinalCtaBand } from "@/components/FinalCtaBand";
import { Footer } from "@/components/Footer";
import { GalleryFilterView } from "@/components/GalleryFilterView";
import { Header } from "@/components/Header";
import { MobileCallBar } from "@/components/MobileCallBar";

export const metadata: Metadata = {
  title: "Galleria e ambiti di intervento",
  description:
    "Galleria fotografica illustrativa dedicata a bagni, rubinetteria, sanitari, docce e impianti domestici — Ezzaari Riparazioni Ferrara.",
  alternates: {
    canonical: `${SITE_URL}/lavori`,
  },
};

export default function LavoriPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="border-b border-[#E3E7E4] bg-[#FAFAF7] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-[#8CAEB1]" />
              <p className="text-xs font-semibold tracking-[0.08em] text-[#285965] uppercase">
                Galleria di settore
              </p>
            </div>
            <h1
              id="contenuto-principale"
              tabIndex={-1}
              className="mt-4 max-w-3xl text-3xl font-extrabold text-[#202827] outline-none sm:text-5xl lg:leading-[1.08]"
            >
              Ambienti, rubinetteria e dettagli di installazione.
            </h1>
            <p className="mt-5 max-w-2xl text-base font-normal leading-[1.65] text-[#777F7D]">
              Questa raccolta presenta immagini illustrative di settore suddivise
              per categoria per mostrare gli ambiti trattati da {BUSINESS.name}.
              Le fotografie non rappresentano cantieri già eseguiti dal
              professionista.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <GalleryFilterView />
          </div>
        </section>

        <FinalCtaBand />
      </main>
      <Footer />
      <MobileCallBar />
    </>
  );
}
