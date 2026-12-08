import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business-data";
import { FinalCtaBand } from "@/components/FinalCtaBand";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCallBar } from "@/components/MobileCallBar";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "L'attività — Abdellatif Ezzaari",
  description:
    "Ezzaari Riparazioni: attività idraulica di Abdellatif Ezzaari con sede in Via dell'Indipendenza 37, operativa a Ferrara e dintorni.",
};

export default function AttivitaPage() {
  return (
    <>
      <Header />
      <main className="flex-1 pt-18 sm:pt-20">
        {/* Intro */}
        <section className="border-b border-[#D9DEDA] bg-[#F7F7F3] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-medium tracking-[0.18em] text-[#244A48] uppercase">
              L&apos;attività
            </p>
            <h1
              id="contenuto-principale"
              tabIndex={-1}
              className="mt-4 max-w-3xl text-4xl font-medium text-[#202725] outline-none sm:text-5xl lg:leading-[1.08]"
            >
              {BUSINESS.name}, un referente diretto a Ferrara.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#69716D] sm:text-lg">
              Attività dedicata a riparazioni idrauliche, impianti domestici e
              lavori per il bagno a {BUSINESS.areaServed}, seguita direttamente
              da {BUSINESS.professional}.
            </p>
          </div>
        </section>

        {/* Owner & Authentic Photo Space */}
        <section className="bg-white py-20 sm:py-28">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-8">
            <Reveal className="lg:col-span-6">
              <div className="flex aspect-[4/3] w-full flex-col justify-between border border-[#D9DEDA] bg-[#F7F7F3] p-8 sm:p-12">
                <span className="text-xs font-medium tracking-[0.16em] text-[#244A48] uppercase">
                  Spazio fotografico autentico
                </span>
                <div className="max-w-sm">
                  <p className="font-[family-name:var(--font-fraunces)] text-2xl font-medium text-[#202725]">
                    Fotografia reale di {BUSINESS.professional}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#69716D]">
                    Spazio riservato a un ritratto autentico del titolare o a
                    uno scatto reale durante un intervento, da inserire solo con
                    materiale fornito e autorizzato.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <h2 className="text-3xl font-medium text-[#202725] sm:text-4xl">
                Chiarezza fin dalla prima telefonata.
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#69716D]">
                <p>
                  Con sede indicata in{" "}
                  <strong className="font-medium text-[#202725]">
                    {BUSINESS.fullAddress}
                  </strong>
                  , {BUSINESS.name} interviene su abitazioni a{" "}
                  {BUSINESS.areaServed} per guasti idraulici, installazioni di
                  sanitari e box doccia, boiler, linee idrauliche e lavori in
                  bagno.
                </p>
                <p>
                  Parlare direttamente con il professionista consente di
                  descrivere con precisione il problema, verificare la fattibilità
                  dell&apos;intervento e richiedere un preventivo prima di
                  decidere.
                </p>
              </div>

              <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-[#D9DEDA] pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.14em] text-[#69716D] uppercase">
                    Referente
                  </dt>
                  <dd className="mt-1 text-base font-medium text-[#202725]">
                    {BUSINESS.professional}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.14em] text-[#69716D] uppercase">
                    Sede e zona
                  </dt>
                  <dd className="mt-1 text-base font-medium text-[#202725]">
                    {BUSINESS.fullAddress}
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex min-h-12 items-center gap-2 bg-[#244A48] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1B3937]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Chiama {BUSINESS.phoneDisplay}</span>
                </a>
                <Link
                  href="/servizi"
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[#202725] underline decoration-[#D9DEDA] underline-offset-4 hover:text-[#244A48]"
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
