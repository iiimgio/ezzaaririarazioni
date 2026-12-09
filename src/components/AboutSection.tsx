import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business-data";
import { Reveal } from "@/components/Reveal";

export function AboutSection() {
  return (
    <section id="attivita" className="bg-[#F0F2EF] py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-8">
        <Reveal className="lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#FAFAF7] shadow-[0_10px_28px_rgba(24,61,70,0.06)] sm:aspect-[5/4]">
            <Image
              src="/images/gallery-heating.jpg"
              alt="Dettaglio di intervento tecnico su impianto domestico (immagine illustrativa)"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-6">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-6 bg-[#8CAEB1]" />
            <p className="text-xs font-semibold tracking-[0.08em] text-[#285965] uppercase">
              L&apos;attività
            </p>
          </div>

          <h2 className="mt-3 text-3xl font-bold text-[#202827] sm:text-4xl lg:leading-[1.12]">
            Un contatto diretto per i tuoi lavori idraulici.
          </h2>

          <div className="mt-6 space-y-4 text-base font-normal leading-[1.65] text-[#777F7D]">
            <p>
              <strong className="font-semibold text-[#202827]">
                {BUSINESS.name}
              </strong>{" "}
              è l&apos;attività idraulica di{" "}
              <strong className="font-semibold text-[#202827]">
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

          <div className="mt-8 border-t border-[#E3E7E4] pt-6">
            <p className="text-xs font-semibold tracking-[0.06em] text-[#777F7D] uppercase">
              Referente
            </p>
            <p className="mt-1 text-2xl font-bold text-[#202827]">
              {BUSINESS.professional}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-12 items-center gap-2.5 rounded-lg bg-[#183D46] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#285965]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Chiama {BUSINESS.phoneDisplay}</span>
            </a>

            <Link
              href="/attivita"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#202827] underline decoration-[#8CAEB1] underline-offset-6 transition-colors hover:text-[#183D46] hover:decoration-[#183D46]"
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
