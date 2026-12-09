import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS, SITE_URL } from "@/lib/business-data";
import { FinalCtaBand } from "@/components/FinalCtaBand";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCallBar } from "@/components/MobileCallBar";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "L'attività — Abdellatif Ezzaari",
  description:
    "Ezzaari Riparazioni: attività idraulica di Abdellatif Ezzaari con sede in Via dell'Indipendenza 37, operativa a Ferrara e dintorni.",
  alternates: {
    canonical: `${SITE_URL}/attivita`,
  },
};

export default function AttivitaPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="border-b border-[#E3E7E4] bg-[#FAFAF7] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-[#8CAEB1]" />
              <p className="text-xs font-semibold tracking-[0.08em] text-[#285965] uppercase">
                L&apos;attività
              </p>
            </div>
            <h1
              id="contenuto-principale"
              tabIndex={-1}
              className="mt-4 max-w-3xl text-3xl font-extrabold text-[#202827] outline-none sm:text-5xl lg:leading-[1.08]"
            >
              {BUSINESS.name}, un referente diretto a Ferrara.
            </h1>
            <p className="mt-5 max-w-2xl text-base font-normal leading-[1.65] text-[#777F7D] sm:text-lg">
              Attività dedicata a riparazioni idrauliche, impianti domestici e
              lavori per il bagno a {BUSINESS.areaServed}, seguita direttamente
              da {BUSINESS.professional}.
            </p>
          </div>
        </section>

        <section className="bg-white py-20 sm:py-28">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-8">
            <Reveal className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F0F2EF] shadow-[0_10px_28px_rgba(24,61,70,0.06)]">
                <Image
                  src="/images/gallery-heating.jpg"
                  alt="Intervento tecnico su impianto idraulico domestico (immagine illustrativa)"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <h2 className="text-3xl font-bold text-[#202827] sm:text-4xl">
                Chiarezza fin dalla prima telefonata.
              </h2>

              <div className="mt-6 space-y-4 text-base font-normal leading-[1.65] text-[#777F7D]">
                <p>
                  Con sede in{" "}
                  <strong className="font-semibold text-[#202827]">
                    {BUSINESS.fullAddress}
                  </strong>
                  , {BUSINESS.name} interviene su abitazioni a{" "}
                  {BUSINESS.areaServed} per guasti idraulici, installazioni di
                  sanitari e box doccia, boiler, linee idrauliche e lavori in
                  bagno.
                </p>
                <p>
                  Parlare direttamente con il professionista consente di
                  descrivere con precisione il problema, valutare l&apos;intervento
                  e richiedere un preventivo prima di decidere.
                </p>
              </div>

              <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E3E7E4] pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold text-[#777F7D]">
                    Referente
                  </dt>
                  <dd className="mt-1 text-base font-semibold text-[#202827]">
                    {BUSINESS.professional}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#777F7D]">
                    Sede e zona
                  </dt>
                  <dd className="mt-1 text-base font-semibold text-[#202827]">
                    {BUSINESS.fullAddress}
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#183D46] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#285965]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Chiama {BUSINESS.phoneDisplay}</span>
                </a>
                <Link
                  href="/servizi"
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#202827] underline decoration-[#8CAEB1] underline-offset-4 hover:text-[#183D46]"
                >
                  <span>Esplora i servizi</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        <FinalCtaBand />
      </main>
      <Footer />
      <MobileCallBar />
    </>
  );
}
