import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BUSINESS, PROCESS_STEPS } from "@/lib/business-data";
import { Reveal } from "@/components/Reveal";

export function ProcessSection() {
  return (
    <section className="border-b border-[#D9DEDA] bg-[#F7F7F3] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-medium tracking-[0.2em] text-[#244A48] uppercase">
                Modalità di contatto
              </p>
              <h2 className="mt-3 text-3xl font-medium text-[#202725] sm:text-4xl">
                Tre passaggi chiari, senza intermediari.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pl-8">
              <p className="text-sm leading-relaxed text-[#69716D]">
                Sede indicata in {BUSINESS.fullAddress}. Operativo a{" "}
                {BUSINESS.areaServed}.
              </p>
            </div>
          </div>
        </Reveal>

        <ol className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
          {PROCESS_STEPS.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.06}>
              <li className="border-t border-[#202725]/20 pt-6">
                <span className="text-xs font-medium tracking-[0.2em] text-[#244A48]">
                  {step.number}
                </span>
                <h3 className="mt-3 font-[family-name:var(--font-fraunces)] text-2xl font-medium text-[#202725]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#69716D]">
                  {step.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>

        {/* Compact Direct Contact Summary Bar */}
        <Reveal delay={0.12}>
          <div className="mt-16 grid grid-cols-1 gap-6 border-t border-[#D9DEDA] pt-8 sm:grid-cols-3">
            <div>
              <p className="text-[11px] font-medium tracking-[0.14em] text-[#69716D] uppercase">
                Telefono diretto
              </p>
              <a
                href={BUSINESS.phoneHref}
                className="mt-1 inline-block font-[family-name:var(--font-fraunces)] text-xl font-medium text-[#244A48] hover:underline"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </div>

            <div>
              <p className="text-[11px] font-medium tracking-[0.14em] text-[#69716D] uppercase">
                Email (da riconfermare)
              </p>
              <a
                href={BUSINESS.emailHref}
                className="mt-1 inline-block text-sm font-medium text-[#202725] break-all hover:text-[#244A48] hover:underline"
              >
                {BUSINESS.email}
              </a>
            </div>

            <div>
              <p className="text-[11px] font-medium tracking-[0.14em] text-[#69716D] uppercase">
                Mappa e modulo
              </p>
              <Link
                href="/contatti"
                className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-[#244A48] underline underline-offset-4 hover:opacity-80"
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
