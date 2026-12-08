import { PROCESS_STEPS } from "@/lib/business-data";
import { Reveal } from "@/components/Reveal";

export function ProcessSection() {
  return (
    <section className="border-b border-[#D9DEDA] bg-[#F7F7F3] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] text-[#244A48] uppercase">
              Come richiedere informazioni
            </p>
            <h2 className="mt-3 text-3xl font-medium text-[#202725] sm:text-4xl">
              Tre passaggi chiari, senza intermediari.
            </h2>
          </div>
        </Reveal>

        <ol className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
          {PROCESS_STEPS.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.06}>
              <li className="border-t border-[#202725]/25 pt-6">
                <span className="text-xs font-medium tracking-[0.2em] text-[#244A48]">
                  {step.number}
                </span>
                <h3 className="mt-3 font-[family-name:var(--font-fraunces)] text-2xl font-medium text-[#202725]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#69716D] sm:text-base">
                  {step.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
