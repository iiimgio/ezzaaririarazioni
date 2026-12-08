import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import {
  BATHROOM_SERVICES,
  BUSINESS,
  REPAIR_AND_SYSTEM_SERVICES,
} from "@/lib/business-data";
import { Reveal } from "@/components/Reveal";

export function ServicesSection() {
  return (
    <section id="servizi" className="bg-[#F7F7F4]">
      {/* Editorial Section Intro */}
      <div className="mx-auto max-w-6xl px-4 pt-20 pb-14 sm:px-6 sm:pt-28 sm:pb-18 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.16em] text-[#173C43] uppercase">
                Servizi
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-[#202729] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                Riparazioni, impianti e lavori per il bagno.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pl-6">
              <p className="text-base leading-relaxed text-[#202729]/75">
                Interventi domestici eseguiti a {BUSINESS.areaServed}, dalla
                ricerca di una perdita fino al rifacimento completo del bagno.
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Block 1: Edge-to-edge Left Photo + Right Editorial List */}
      <div className="grid w-full grid-cols-1 border-y border-[#E8ECEB] bg-white lg:grid-cols-2">
        <div className="relative min-h-[320px] w-full sm:min-h-[440px] lg:min-h-[600px]">
          <Image
            src="/images/faucet-editorial.jpg"
            alt="Rubinetteria cromata con flusso d'acqua su lavabo in ceramica (immagine illustrativa del settore)"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center px-5 py-14 sm:px-10 sm:py-20 lg:px-16 xl:px-20">
          <Reveal>
            <p className="text-xs font-medium tracking-[0.16em] text-[#173C43] uppercase">
              Riparazioni e impianti
            </p>

            <div className="mt-8 divide-y divide-[#E8ECEB]">
              {REPAIR_AND_SYSTEM_SERVICES.map((service) => (
                <div key={service.id} className="py-6 first:pt-0 last:pb-0">
                  <h3 className="text-xl font-semibold text-[#202729] sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#202729]/75 sm:text-base">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-12 items-center gap-2.5 bg-[#173C43] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#102D33]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Chiama per informazioni · {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Block 2: Left Editorial List + Edge-to-edge Right Photo */}
      <div className="grid w-full grid-cols-1 border-b border-[#E8ECEB] bg-[#F7F7F4] lg:grid-cols-2">
        <div className="order-2 flex flex-col justify-center px-5 py-14 sm:px-10 sm:py-20 lg:order-1 lg:px-16 xl:px-20">
          <Reveal>
            <p className="text-xs font-medium tracking-[0.16em] text-[#173C43] uppercase">
              Bagno e installazioni
            </p>

            <div className="mt-8 divide-y divide-[#E8ECEB]">
              {BATHROOM_SERVICES.map((service) => (
                <div key={service.id} className="py-6 first:pt-0 last:pb-0">
                  <h3 className="text-xl font-semibold text-[#202729] sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#202729]/75 sm:text-base">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a
                href="#contatti"
                className="inline-flex min-h-11 items-center gap-2 border-b border-[#173C43] pb-1 text-sm font-semibold text-[#173C43] transition-opacity hover:opacity-75"
              >
                <span>Richiedi un preventivo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="relative order-1 min-h-[320px] w-full sm:min-h-[440px] lg:order-2 lg:min-h-[600px]">
          <Image
            src="/images/gallery-shower.jpg"
            alt="Bagno ristrutturato con lavabo da appoggio, rubinetto a parete e sanitari (immagine illustrativa del settore)"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
