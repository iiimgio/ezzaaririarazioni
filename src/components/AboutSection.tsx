import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business-data";
import { Reveal } from "@/components/Reveal";

export function AboutSection() {
  return (
    <section id="attivita" className="bg-[#FAFAF8] py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-8">
        {/* Large Photograph + Authentic Owner Space Note */}
        <Reveal className="lg:col-span-6">
          <figure>
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E2E6E2] sm:aspect-[5/4]">
              <Image
                src="/images/gallery-heating.jpg"
                alt="Dettaglio di intervento tecnico su impianto domestico (immagine illustrativa)"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs text-[#707772]">
              Spazio predisposto per una futura fotografia autentica di{" "}
              {BUSINESS.professional} al lavoro.
            </figcaption>
          </figure>
        </Reveal>

        {/* Concrete Presentation */}
        <Reveal delay={0.08} className="lg:col-span-6">
          <p className="text-xs font-medium tracking-[0.08em] text-[#285B63] uppercase">
            L&apos;attività
          </p>
          <h2 className="mt-3 text-3xl font-bold text-[#202522] sm:text-4xl lg:leading-[1.12]">
            Un contatto diretto per i tuoi lavori idraulici.
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-[#707772]">
            <p>
              <strong className="font-medium text-[#202522]">
                {BUSINESS.name}
              </strong>{" "}
              è l&apos;attività idraulica di{" "}
              <strong className="font-medium text-[#202522]">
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

          <div className="mt-8 border-t border-[#E2E6E2] pt-6">
            <p className="text-xs font-medium tracking-[0.06em] text-[#707772] uppercase">
              Referente
            </p>
            <p className="mt-1 text-2xl font-medium text-[#202522]">
              {BUSINESS.professional}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-12 items-center gap-2.5 bg-[#285B63] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1F484F]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Chiama {BUSINESS.phoneDisplay}</span>
            </a>

            <Link
              href="/attivita"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[#202522] underline decoration-[#E2E6E2] underline-offset-6 transition-colors hover:text-[#285B63] hover:decoration-[#285B63]"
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
