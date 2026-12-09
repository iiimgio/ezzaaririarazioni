import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/lib/business-data";
import { Reveal } from "@/components/Reveal";

export function ServicesSection() {
  return (
    <section
      id="servizi"
      className="border-t border-[#E3E7E4] bg-[#FAFAF7] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 pb-14 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-[#8CAEB1]" />
                <p className="text-xs font-semibold tracking-[0.08em] text-[#285965] uppercase">
                  Servizi
                </p>
              </div>
              <h2 className="mt-3 text-3xl font-bold text-[#202827] sm:text-4xl lg:leading-[1.12]">
                Sei aree di intervento per impianti e bagno.
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pl-8">
              <p className="text-sm font-normal leading-[1.65] text-[#777F7D] sm:text-base">
                Scegli una categoria per consultare i dettagli, le situazioni
                trattate e le informazioni utili prima di chiamare.
              </p>
              <Link
                href="/servizi"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#183D46] underline decoration-[#8CAEB1] underline-offset-4 hover:decoration-[#183D46]"
              >
                <span>Vedi tutti i servizi</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Clean 2-Column Editorial Service Directory with Pertinent Photography */}
        <div className="grid grid-cols-1 gap-x-12 gap-y-12 border-t border-[#E3E7E4] pt-12 md:grid-cols-2">
          {SERVICE_CATEGORIES.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.04}>
              <article className="group flex flex-col gap-5 border-b border-[#E3E7E4] pb-10">
                <Link
                  href={`/servizi/${service.slug}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F0F2EF]"
                >
                  <Image
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 48vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </Link>

                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-bold tracking-[0.06em] text-[#8CAEB1]">
                      {service.number}
                    </span>
                    <h3 className="text-xl font-bold text-[#202827] sm:text-2xl">
                      <Link
                        href={`/servizi/${service.slug}`}
                        className="transition-colors hover:text-[#183D46]"
                      >
                        {service.title}
                      </Link>
                    </h3>
                  </div>

                  <p className="mt-2.5 text-sm font-normal leading-[1.65] text-[#777F7D] sm:text-base">
                    {service.shortDescription}
                  </p>

                  <Link
                    href={`/servizi/${service.slug}`}
                    className="mt-4 inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-[#183D46] transition-colors hover:text-[#285965]"
                  >
                    <span>Approfondisci</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
