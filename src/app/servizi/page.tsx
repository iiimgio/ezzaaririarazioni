import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Phone } from "lucide-react";
import { BUSINESS, SERVICE_CATEGORIES, SITE_URL } from "@/lib/business-data";
import { FinalCtaBand } from "@/components/FinalCtaBand";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCallBar } from "@/components/MobileCallBar";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Servizi idraulici a Ferrara",
  description:
    "Ricerca perdite, disostruzione scarichi, montaggio sanitari, box doccia, boiler, impianti e ristrutturazione bagno a Ferrara e dintorni. Chiama 327 090 6000.",
  alternates: {
    canonical: `${SITE_URL}/servizi`,
  },
};

export default function ServiziPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="border-b border-[#E3E7E4] bg-[#FAFAF7] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-[#8CAEB1]" />
              <p className="text-xs font-semibold tracking-[0.08em] text-[#285965] uppercase">
                Servizi · {BUSINESS.areaServed}
              </p>
            </div>
            <h1
              id="contenuto-principale"
              tabIndex={-1}
              className="mt-4 max-w-2xl text-3xl font-extrabold text-[#202827] outline-none sm:text-5xl lg:leading-[1.08]"
            >
              Interventi idraulici per impianti e ambienti bagno.
            </h1>
            <p className="mt-5 max-w-xl text-base font-normal leading-[1.65] text-[#777F7D]">
              Sei categorie principali di lavoro domestico a{" "}
              {BUSINESS.areaServed}. Apri la pagina dedicata a ciascun servizio
              per leggere cosa trattiamo e quali informazioni comunicare.
            </p>
          </div>
        </section>

        <section className="bg-white py-12 sm:py-20">
          <div className="mx-auto max-w-6xl divide-y divide-[#E3E7E4] px-5 sm:px-6 lg:px-8">
            {SERVICE_CATEGORIES.map((service) => (
              <article
                key={service.slug}
                id={service.id}
                className="py-14 first:pt-4 last:pb-4 sm:py-18"
              >
                <Reveal>
                  <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
                    <div className="lg:col-span-6">
                      <span className="text-xs font-bold tracking-[0.08em] text-[#8CAEB1]">
                        {service.number}
                      </span>

                      <h2 className="mt-3 text-2xl font-bold text-[#202827] sm:text-3xl">
                        <Link
                          href={`/servizi/${service.slug}`}
                          className="transition-colors hover:text-[#183D46]"
                        >
                          {service.title}
                        </Link>
                      </h2>

                      <p className="mt-4 max-w-xl text-base font-normal leading-[1.65] text-[#777F7D]">
                        {service.extendedDescription}
                      </p>

                      <ul className="mt-6 space-y-2.5 border-t border-[#E3E7E4] pt-5 text-sm text-[#202827]">
                        {service.interventions.slice(0, 3).map((detail) => (
                          <li key={detail} className="flex items-start gap-2.5">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#285965]"
                              aria-hidden="true"
                            />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7 flex flex-wrap items-center gap-5">
                        <Link
                          href={`/servizi/${service.slug}`}
                          className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#183D46] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#285965]"
                        >
                          <span>Vai alla scheda servizio</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>

                        <a
                          href={BUSINESS.phoneHref}
                          className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[#183D46] hover:underline"
                        >
                          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{BUSINESS.phoneDisplay}</span>
                        </a>
                      </div>
                    </div>

                    <div className="lg:col-span-6">
                      <Link
                        href={`/servizi/${service.slug}`}
                        className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F0F2EF]"
                      >
                        <Image
                          src={service.imageSrc}
                          alt={service.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 48vw"
                          className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                        />
                      </Link>
                    </div>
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
