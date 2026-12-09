import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Phone } from "lucide-react";
import { BUSINESS, SERVICE_CATEGORIES } from "@/lib/business-data";
import { FinalCtaBand } from "@/components/FinalCtaBand";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCallBar } from "@/components/MobileCallBar";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Servizi idraulici a Ferrara",
  description:
    "Ricerca perdite, disostruzione scarichi, montaggio sanitari, box doccia, boiler, impianti e ristrutturazione bagno a Ferrara e dintorni. Chiama 327 090 6000.",
};

export default function ServiziPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Clean Editorial Page Header */}
        <section className="border-b border-[#E2E6E2] bg-[#FAFAF8] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <p className="text-[11px] font-medium tracking-[0.08em] text-[#285B63] uppercase">
              Servizi · {BUSINESS.areaServed}
            </p>
            <h1
              id="contenuto-principale"
              tabIndex={-1}
              className="mt-4 max-w-2xl text-3xl font-medium text-[#202522] outline-none sm:text-5xl lg:leading-[1.08]"
            >
              Interventi idraulici per impianti e ambienti bagno.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#707772]">
              Sei categorie principali di intervento domestico a{" "}
              {BUSINESS.areaServed}, valutate direttamente con{" "}
              {BUSINESS.professional}.
            </p>

            <nav
              aria-label="Indice servizi"
              className="mt-10 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-[#E2E6E2] pt-6 text-sm"
            >
              {SERVICE_CATEGORIES.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="font-medium text-[#202522]/75 transition-colors hover:text-[#285B63]"
                >
                  <span className="mr-1.5 text-xs text-[#285B63]">
                    {service.number}
                  </span>
                  {service.title}
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* Contained Editorial Service Sections with Selective Photography */}
        <section className="bg-white py-12 sm:py-20">
          <div className="mx-auto max-w-6xl divide-y divide-[#E2E6E2] px-4 sm:px-6 lg:px-8">
            {SERVICE_CATEGORIES.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="py-14 first:pt-4 last:pb-4 sm:py-18"
              >
                <Reveal>
                  <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
                    <div
                      className={
                        service.imageSrc ? "lg:col-span-6" : "lg:col-span-8"
                      }
                    >
                      <span className="text-xs font-medium tracking-[0.08em] text-[#285B63]">
                        {service.number}
                      </span>

                      <h2 className="mt-3 text-2xl font-bold text-[#202522] sm:text-3xl">
                        {service.title}
                      </h2>

                      <p className="mt-4 max-w-xl text-base leading-relaxed text-[#707772]">
                        {service.extendedDescription}
                      </p>

                      <ul className="mt-6 space-y-2.5 border-t border-[#E2E6E2] pt-5 text-sm text-[#202522]">
                        {service.details.map((detail) => (
                          <li key={detail} className="flex items-start gap-2.5">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#285B63]"
                              aria-hidden="true"
                            />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>

                      {service.note && (
                        <p className="mt-4 text-xs leading-relaxed text-[#707772]">
                          Nota: {service.note}
                        </p>
                      )}

                      <div className="mt-7 flex flex-wrap items-center gap-6">
                        <a
                          href={BUSINESS.phoneHref}
                          className="inline-flex min-h-11 items-center gap-2 bg-[#285B63] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1F484F]"
                        >
                          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Chiama {BUSINESS.phoneDisplay}</span>
                        </a>

                        <Link
                          href="/contatti"
                          className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-[#202522] underline decoration-[#E2E6E2] underline-offset-4 hover:text-[#285B63]"
                        >
                          <span>Richiedi informazioni</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>

                    {service.imageSrc && service.imageAlt && (
                      <div className="lg:col-span-6">
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#FAFAF8]">
                          <Image
                            src={service.imageSrc}
                            alt={service.imageAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 48vw"
                            className="object-cover"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </Reveal>
              </article>
            ))}
          </div>
        </section>

        <FinalCtaBand />
      </main>
      <Footer />
      <MobileCallBar />
    </>
  );
}
