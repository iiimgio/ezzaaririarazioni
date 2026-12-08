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
      <main className="flex-1 pt-18 sm:pt-20">
        {/* Page Header */}
        <section className="border-b border-[#D9DEDA] bg-[#F7F7F3] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-medium tracking-[0.18em] text-[#244A48] uppercase">
              Servizi · {BUSINESS.areaServed}
            </p>
            <h1
              id="contenuto-principale"
              tabIndex={-1}
              className="mt-4 max-w-3xl text-4xl font-medium text-[#202725] outline-none sm:text-5xl lg:leading-[1.08]"
            >
              Interventi idraulici per impianti e ambienti bagno.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#69716D] sm:text-lg">
              Sei categorie principali di lavoro domestico a {BUSINESS.areaServed}
              . Ogni intervento viene valutato direttamente con{" "}
              {BUSINESS.professional} in base al problema o al progetto.
            </p>

            {/* Quick Anchor Index */}
            <nav
              aria-label="Indice servizi"
              className="mt-10 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-[#D9DEDA] pt-6 text-sm"
            >
              {SERVICE_CATEGORIES.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="font-medium text-[#202725]/75 transition-colors hover:text-[#244A48]"
                >
                  <span className="mr-1.5 text-xs text-[#244A48]">
                    {service.number}
                  </span>
                  {service.title}
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* Detailed Full-Width Alternating Service Sections */}
        <section className="bg-white">
          <div className="divide-y divide-[#D9DEDA]">
            {SERVICE_CATEGORIES.map((service, index) => {
              const reversed = index % 2 === 1;
              return (
                <article
                  key={service.id}
                  id={service.id}
                  className="grid w-full grid-cols-1 lg:grid-cols-2"
                >
                  <div
                    className={`relative min-h-[320px] w-full bg-[#D9DEDA] sm:min-h-[420px] lg:min-h-[540px] ${
                      reversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <Image
                      src={service.imageSrc}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>

                  <div
                    className={`flex flex-col justify-center px-5 py-14 sm:px-10 sm:py-20 lg:px-16 xl:px-20 ${
                      reversed
                        ? "bg-[#F7F7F3] lg:order-1"
                        : "bg-white lg:order-2"
                    }`}
                  >
                    <Reveal>
                      <span className="text-xs font-medium tracking-[0.2em] text-[#244A48]">
                        {service.number}
                      </span>

                      <h2 className="mt-3 text-3xl font-medium text-[#202725] sm:text-4xl">
                        {service.title}
                      </h2>

                      <p className="mt-4 max-w-lg text-base leading-relaxed text-[#69716D]">
                        {service.extendedDescription}
                      </p>

                      <ul className="mt-6 space-y-2.5 border-t border-[#D9DEDA] pt-6 text-sm text-[#202725]">
                        {service.details.map((detail) => (
                          <li key={detail} className="flex items-start gap-2.5">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#244A48]"
                              aria-hidden="true"
                            />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>

                      {service.note && (
                        <p className="mt-5 text-xs leading-relaxed text-[#69716D]">
                          Nota: {service.note}
                        </p>
                      )}

                      <div className="mt-8 flex flex-wrap items-center gap-5">
                        <a
                          href={BUSINESS.phoneHref}
                          className="inline-flex min-h-12 items-center gap-2 bg-[#244A48] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1B3937]"
                        >
                          <Phone className="h-4 w-4" aria-hidden="true" />
                          <span>Chiama {BUSINESS.phoneDisplay}</span>
                        </a>

                        <Link
                          href="/contatti"
                          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[#202725] underline decoration-[#D9DEDA] underline-offset-4 hover:text-[#244A48] hover:decoration-[#244A48]"
                        >
                          <span>Richiedi informazioni</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </Reveal>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <FinalCtaBand />
      </main>
      <Footer />
      <MobileCallBar />
    </>
  );
}
