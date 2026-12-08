import Image from "next/image";
import { BUSINESS } from "@/lib/business-data";
import { Reveal } from "@/components/Reveal";

export function AboutSection() {
  return (
    <section id="chi-siamo" className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-8">
        <Reveal className="lg:col-span-6">
          <p className="text-xs font-medium tracking-[0.16em] text-[#173C43] uppercase">
            L&apos;attività
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-[#202729] sm:text-4xl lg:leading-[1.14]">
            {BUSINESS.name}, contatto diretto a Ferrara.
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-[#202729]/80">
            <p>
              {BUSINESS.name} è l&apos;attività idraulica di{" "}
              <strong className="font-semibold text-[#202729]">
                {BUSINESS.professional}
              </strong>
              , con sede in {BUSINESS.fullAddress}, attiva per interventi
              domestici a {BUSINESS.areaServed}.
            </p>
            <p>
              Chiamando il numero diretto parli subito con chi esegue il lavoro:
              puoi descrivere il guasto o l&apos;intervento previsto in casa e
              richiedere informazioni o un preventivo prima di procedere.
            </p>
          </div>

          <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E8ECEB] pt-6 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium tracking-[0.1em] text-[#202729]/55 uppercase">
                Professionista
              </dt>
              <dd className="mt-1 text-base font-medium text-[#202729]">
                {BUSINESS.professional}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium tracking-[0.1em] text-[#202729]/55 uppercase">
                Zona operativa
              </dt>
              <dd className="mt-1 text-base font-medium text-[#202729]">
                {BUSINESS.areaServed}
              </dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8ECEB] sm:aspect-[5/4]">
            <Image
              src="/images/gallery-heating.jpg"
              alt="Intervento tecnico di regolazione su impianto termoidraulico"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
