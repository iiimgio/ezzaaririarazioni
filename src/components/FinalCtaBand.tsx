import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business-data";
import { Reveal } from "@/components/Reveal";

export function FinalCtaBand() {
  return (
    <section className="bg-[#183D46] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-[#8CAEB1]" />
                <p className="text-xs font-semibold tracking-[0.08em] text-[#8CAEB1] uppercase">
                  Contatto diretto
                </p>
              </div>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl lg:leading-[1.12]">
                Hai un intervento da valutare?
              </h2>
              <p className="mt-4 text-base font-normal leading-[1.6] text-white/85 sm:text-lg">
                Descrivi il lavoro di cui hai bisogno e contatta direttamente{" "}
                {BUSINESS.professional}.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg bg-white px-7 py-3 text-sm font-bold text-[#183D46] transition-colors hover:bg-[#FAFAF7]"
              >
                <Phone
                  className="h-4 w-4 shrink-0 text-[#183D46]"
                  aria-hidden="true"
                />
                <span>Chiama ora</span>
              </a>

              <Link
                href="/contatti"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <span>Invia una richiesta</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
