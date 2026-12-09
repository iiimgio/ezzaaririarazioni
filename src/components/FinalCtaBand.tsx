import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business-data";
import { Reveal } from "@/components/Reveal";

export function FinalCtaBand() {
  return (
    <section className="bg-[#285B63] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.08em] text-white/75 uppercase">
                Contatto diretto
              </p>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl lg:leading-[1.12]">
                Hai un lavoro idraulico da fare?
              </h2>
              <p className="mt-4 text-base font-normal leading-[1.6] text-white/85 sm:text-lg">
                Parla direttamente con {BUSINESS.professional} e descrivi il tuo
                problema.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 bg-white px-7 py-3 text-sm font-semibold text-[#202522] transition-colors hover:bg-[#FAFAF8]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#285B63]" aria-hidden="true" />
                <span>Chiama {BUSINESS.phoneDisplay}</span>
              </a>

              <Link
                href="/contatti"
                className="inline-flex min-h-12 items-center justify-center gap-2 border border-white/35 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <span>Pagina contatti</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
