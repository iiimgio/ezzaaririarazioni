import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS, SERVICE_CATEGORIES } from "@/lib/business-data";
import { Reveal } from "@/components/Reveal";

export function ServicesSection() {
  return (
    <section
      id="servizi"
      className="border-t border-[#D9DEDA] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Intro */}
        <Reveal>
          <div className="grid grid-cols-1 gap-6 pb-14 lg:grid-cols-12 lg:items-end lg:pb-20">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.18em] text-[#244A48] uppercase">
                Servizi · Da confermare con il titolare
              </p>
              <h2 className="mt-3 text-3xl font-medium text-[#202725] sm:text-5xl lg:leading-[1.08]">
                Sei ambiti di intervento per la tua casa.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pl-8">
              <p className="text-base leading-relaxed text-[#69716D]">
                Dalle riparazioni quotidiane al rifacimento completo del bagno.
                Ogni lavorazione viene valutata direttamente sul problema
                descritto.
              </p>
              <Link
                href="/servizi"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#244A48] underline underline-offset-4 hover:opacity-80"
              >
                <span>Vai alla pagina dedicata ai servizi</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Alternating Editorial Rows (NO 6 identical cards) */}
        <div className="divide-y divide-[#D9DEDA] border-t border-[#D9DEDA]">
          {SERVICE_CATEGORIES.map((service, index) => {
            const reversed = index % 2 === 1;
            return (
              <Reveal key={service.id}>
                <article className="grid grid-cols-1 gap-8 py-12 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-12">
                  {/* Large Editorial Photo */}
                  <div
                    className={`lg:col-span-6 ${
                      reversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F7F7F3]">
                      <Image
                        src={service.imageSrc}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className={`object-cover ${service.imagePosition ?? "object-center"}`}
                      />
                    </div>
                  </div>

                  {/* Clean Editorial Text Block */}
                  <div
                    className={`lg:col-span-6 ${
                      reversed ? "lg:order-1 lg:pr-6" : "lg:order-2 lg:pl-6"
                    }`}
                  >
                    <span className="text-xs font-medium tracking-[0.2em] text-[#244A48]">
                      {service.number}
                    </span>

                    <h3 className="mt-3 font-[family-name:var(--font-fraunces)] text-2xl font-medium text-[#202725] sm:text-3xl">
                      {service.title}
                    </h3>

                    <p className="mt-3 max-w-lg text-base leading-relaxed text-[#69716D]">
                      {service.shortDescription}
                    </p>

                    {service.note && (
                      <p className="mt-3 text-xs leading-relaxed text-[#69716D]/90">
                        Nota: {service.note}
                      </p>
                    )}

                    <div className="mt-6 flex flex-wrap items-center gap-6">
                      <a
                        href={BUSINESS.phoneHref}
                        className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-[#244A48] transition-opacity hover:opacity-75"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Chiama per informazioni</span>
                      </a>

                      <Link
                        href={`/servizi#${service.id}`}
                        className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-[#202725]/75 transition-colors hover:text-[#202725]"
                      >
                        <span>Dettagli</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
