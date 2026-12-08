import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business-data";
import { Reveal } from "@/components/Reveal";

export function AboutSection() {
  return (
    <section id="attivita" className="bg-[#F7F7F3] py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-8">
        {/* Large Photograph + Authentic Owner Space Note */}
        <Reveal className="lg:col-span-6">
          <figure>
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#D9DEDA] sm:aspect-[5/4]">
              <Image
                src="/images/gallery-heating.jpg"
                alt="Dettaglio di intervento tecnico su impianto domestico (immagine illustrativa)"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs text-[#69716D]">
              Spazio predisposto per una futura fotografia autentica di{" "}
              {BUSINESS.professional} al lavoro.
            </figcaption>
          </figure>
        </Reveal>

        {/* Concrete Presentation */}
        <Reveal delay={0.08} className="lg:col-span-6">
          <p className="text-xs font-medium tracking-[0.18em] text-[#244A48] uppercase">
            L&apos;attività
          </p>
          <h2 className="mt-3 text-3xl font-medium text-[#202725] sm:text-4xl lg:leading-[1.12]">
            Un contatto diretto per i tuoi lavori idraulici.
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-[#69716D]">
            <p>
              <strong className="font-medium text-[#202725]">
                {BUSINESS.name}
              </strong>{" "}
              è l&apos;attività idraulica di{" "}
              <strong className="font-medium text-[#202725]">
                {BUSINESS.professional}
              </strong>
              , con sede in {BUSINESS.fullAddress}.
            </p>
            <p>
              Ogni richiesta passa direttamente dal professionista: puoi
              spiegare il guasto o l&apos;intervento da pianificare a casa,
              chiarire subito di cosa c&apos;è bisogno e richiedere un
              preventivo.
            </p>
          </div>

          <div className="mt-8 border-t border-[#D9DEDA] pt-6">
            <p className="text-xs font-medium tracking-[0.14em] text-[#69716D] uppercase">
              Referente
            </p>
            <p className="mt-1 font-[family-name:var(--font-fraunces)] text-2xl font-medium text-[#202725]">
              {BUSINESS.professional}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-12 items-center gap-2.5 bg-[#244A48] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1B3937]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Chiama {BUSINESS.phoneDisplay}</span>
            </a>

            <Link
              href="/attivita"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[#202725] underline decoration-[#D9DEDA] underline-offset-6 transition-colors hover:text-[#244A48] hover:decoration-[#244A48]"
            >
              <span>Scopri l&apos;attività</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
