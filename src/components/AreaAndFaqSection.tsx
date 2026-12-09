import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { BUSINESS, GENERAL_FAQS } from "@/lib/business-data";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/Reveal";

export function AreaAndFaqSection() {
  return (
    <>
      {/* Area Operativa */}
      <section className="border-y border-[#E3E7E4] bg-[#F0F2EF] py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <Reveal className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-[#8CAEB1]" />
              <p className="text-xs font-semibold tracking-[0.08em] text-[#285965] uppercase">
                Area operativa
              </p>
            </div>
            <h2 className="mt-3 text-3xl font-bold text-[#202827] sm:text-4xl">
              Operativo a {BUSINESS.areaServed}.
            </h2>
            <p className="mt-4 max-w-2xl text-base font-normal leading-[1.65] text-[#777F7D]">
              L&apos;attività ha sede in {BUSINESS.fullAddress} e svolge
              interventi a {BUSINESS.areaServed}. Se abiti in una frazione o in
              una località vicina, contatta direttamente {BUSINESS.professional}{" "}
              per verificare se la tua zona rientra nell&apos;area coperta.
            </p>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-5">
            <div className="rounded-xl border border-[#E3E7E4] bg-white p-6 sm:p-7">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#285965]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-bold text-[#202827]">
                    Verifica la tua località
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#777F7D]">
                    Indica paese o quartiere al telefono oppure nella pagina
                    contatti per avere conferma sulla copertura.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#183D46] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#285965]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
                <Link
                  href="/contatti"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-[#E3E7E4] px-4 py-2 text-sm font-semibold text-[#202827] transition-colors hover:border-[#183D46] hover:text-[#183D46]"
                >
                  <span>Chiedi informazioni</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Domande Frequenti Generali */}
      <section className="bg-[#FAFAF7] py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-[#8CAEB1]" />
              <p className="text-xs font-semibold tracking-[0.08em] text-[#285965] uppercase">
                Domande frequenti
              </p>
            </div>
            <h2 className="mt-3 text-3xl font-bold text-[#202827]">
              Informazioni utili prima di contattarci.
            </h2>
            <p className="mt-4 text-sm font-normal leading-[1.65] text-[#777F7D]">
              Risposte essenziali su come richiedere un intervento, preparare la
              chiamata o chiedere un preventivo.
            </p>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-8">
            <FaqAccordion items={GENERAL_FAQS} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
