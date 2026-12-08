import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS, SERVICE_CATEGORIES } from "@/lib/business-data";
import { Reveal } from "@/components/Reveal";

export function ServicesSection() {
  return (
    <section
      id="servizi"
      className="border-t border-[#D9DEDA] bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Column: Short Title + 2 Curated Selective Photos */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="text-[11px] font-medium tracking-[0.2em] text-[#244A48] uppercase">
                  Servizi
                </p>
                <h2 className="mt-3 text-3xl font-medium text-[#202725] sm:text-4xl lg:leading-[1.12]">
                  Lavori idraulici per la casa e il bagno.
                </h2>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#69716D] sm:text-base">
                  Interventi diretti a {BUSINESS.areaServed}, valutati sul
                  problema reale. Elenco soggetto a conferma con il titolare.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-6">
                  <Link
                    href="/servizi"
                    className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-[#244A48] underline decoration-[#244A48]/40 underline-offset-6 transition-colors hover:decoration-[#244A48]"
                  >
                    <span>Approfondisci i servizi</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                {/* Selective Curated Editorial Photography (only 2 proportioned details) */}
                <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-1 lg:gap-6">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F7F3]">
                    <Image
                      src="/images/gallery-sanitari.jpg"
                      alt="Miscelatore moderno in acciaio spazzolato su lavabo bianco (foto illustrativa)"
                      fill
                      sizes="(max-width: 1024px) 48vw, 38vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F7F3] lg:aspect-[16/10]">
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
            <ol className="divide-y divide-[#D9DEDA] border-y border-[#D9DEDA]">
              {SERVICE_CATEGORIES.map((service, index) => (
                <Reveal key={service.id} delay={index * 0.04}>
                  <li className="py-8 sm:py-9">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-8">
                      <span className="shrink-0 text-xs font-medium tracking-[0.2em] text-[#244A48]">
                        {service.number}
                      </span>

                      <div className="flex-1">
                        <h3 className="font-[family-name:var(--font-fraunces)] text-xl font-medium text-[#202725] sm:text-2xl">
                          {service.title}
                        </h3>

                        <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[#69716D] sm:text-base">
                          {service.shortDescription}
                        </p>

                        {service.note && (
                          <p className="mt-2.5 text-xs leading-relaxed text-[#69716D]/85">
                            Nota: {service.note}
                          </p>
                        )}

                        <div className="mt-4 flex flex-wrap items-center gap-6">
                          <Link
                            href={`/servizi#${service.id}`}
                            className="inline-flex min-h-9 items-center gap-1.5 text-xs font-medium tracking-wide text-[#202725]/80 uppercase transition-colors hover:text-[#244A48]"
                          >
                            <span>Dettagli</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>

                          <a
                            href={BUSINESS.phoneHref}
                            className="inline-flex min-h-9 items-center gap-1.5 text-xs font-medium tracking-wide text-[#244A48] uppercase transition-opacity hover:opacity-75"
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
