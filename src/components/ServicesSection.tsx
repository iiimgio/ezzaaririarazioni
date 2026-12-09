import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS, SERVICE_CATEGORIES } from "@/lib/business-data";
import { Reveal } from "@/components/Reveal";

export function ServicesSection() {
  return (
    <section
      id="servizi"
      className="border-t border-[#E3E7E4] bg-[#FAFAF7] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Column: Brief Title + 2 Curated Photos */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-px w-6 bg-[#8CAEB1]" />
                  <p className="text-xs font-semibold tracking-[0.08em] text-[#285965] uppercase">
                    Servizi
                  </p>
                </div>

                <h2 className="mt-3 text-3xl font-bold text-[#202827] sm:text-4xl lg:leading-[1.12]">
                  Lavori idraulici per la casa e il bagno.
                </h2>

                <p className="mt-4 max-w-sm text-sm font-normal leading-[1.65] text-[#777F7D] sm:text-base">
                  Interventi diretti a {BUSINESS.areaServed}, valutati sul
                  problema reale e concordati con chiarezza.
                </p>

                <div className="mt-6">
                  <Link
                    href="/servizi"
                    className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[#183D46] underline decoration-[#8CAEB1] underline-offset-6 transition-colors hover:decoration-[#183D46]"
                  >
                    <span>Approfondisci i servizi</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-1 lg:gap-6">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F0F2EF]">
                    <Image
                      src="/images/gallery-sanitari.jpg"
                      alt="Miscelatore moderno in acciaio spazzolato su lavabo bianco (foto illustrativa)"
                      fill
                      sizes="(max-width: 1024px) 48vw, 38vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F0F2EF] lg:aspect-[16/10]">
                    <Image
                      src="/images/gallery-shower.jpg"
                      alt="Ambiente bagno ristrutturato con lavabo da appoggio e sanitari (foto illustrativa)"
                      fill
                      sizes="(max-width: 1024px) 48vw, 38vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right Editorial Numbered Index (01–06) */}
          <div className="lg:col-span-7">
            <ol className="divide-y divide-[#E3E7E4] border-y border-[#E3E7E4]">
              {SERVICE_CATEGORIES.map((service, index) => (
                <Reveal key={service.id} delay={index * 0.04}>
                  <li className="py-8 sm:py-9">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-8">
                      <span className="shrink-0 text-xs font-bold tracking-[0.08em] text-[#8CAEB1]">
                        {service.number}
                      </span>

                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-[#202827] sm:text-2xl">
                          {service.title}
                        </h3>

                        <p className="mt-2.5 max-w-lg text-sm font-normal leading-[1.65] text-[#777F7D] sm:text-base">
                          {service.shortDescription}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-6">
                          <Link
                            href={`/servizi#${service.id}`}
                            className="inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold tracking-wide text-[#202827]/80 uppercase transition-colors hover:text-[#183D46]"
                          >
                            <span>Dettagli</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>

                          <a
                            href={BUSINESS.phoneHref}
                            className="inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold tracking-wide text-[#183D46] uppercase transition-colors hover:text-[#285965]"
                          >
                            <Phone className="h-3 w-3" aria-hidden="true" />
                            <span>Richiedi informazioni</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
