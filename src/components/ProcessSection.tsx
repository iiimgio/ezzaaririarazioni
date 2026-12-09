import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BUSINESS, PROCESS_STEPS } from "@/lib/business-data";
import { Reveal } from "@/components/Reveal";

export function ProcessSection() {
  return (
    <section className="border-b border-[#E3E7E4] bg-[#F0F2EF] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-[#8CAEB1]" />
                <p className="text-xs font-semibold tracking-[0.08em] text-[#285965] uppercase">
                  Modalità di contatto
                </p>
              </div>
              <h2 className="mt-3 text-3xl font-bold text-[#202827] sm:text-4xl">
                Tre passaggi chiari, senza intermediari.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pl-8">
              <p className="text-sm font-normal leading-[1.65] text-[#777F7D]">
                Sede in {BUSINESS.fullAddress}. Operativo a {BUSINESS.areaServed}.
              </p>
            </div>
          </div>
        </Reveal>

        <ol className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
          {PROCESS_STEPS.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.06}>
              <li className="border-t border-[#8CAEB1]/50 pt-6">
                <span className="text-xs font-bold tracking-[0.08em] text-[#285965]">
                  {step.number}
                </span>
                <h3 className="mt-3 text-xl font-bold text-[#202827]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm font-normal leading-[1.65] text-[#777F7D]">
                  {step.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.12}>
          <div className="mt-16 grid grid-cols-1 gap-6 border-t border-[#E3E7E4] pt-8 sm:grid-cols-3">
            <div>
              <p className="text-xs font-semibold text-[#777F7D]">
                Telefono diretto
              </p>
              <a
                href={BUSINESS.phoneHref}
                className="mt-1 inline-block text-xl font-bold text-[#183D46] hover:underline"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#777F7D]">Email</p>
              <a
                href={BUSINESS.emailHref}
                className="mt-1 inline-block text-sm font-semibold text-[#202827] break-all hover:text-[#183D46] hover:underline"
              >
                {BUSINESS.email}
              </a>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#777F7D]">
                Mappa e modulo
              </p>
              <Link
                href="/contatti"
                className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-[#183D46] underline decoration-[#8CAEB1] underline-offset-4 hover:decoration-[#183D46]"
              >
                <span>Apri pagina contatti</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
