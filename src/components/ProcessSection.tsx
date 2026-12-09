import { DIRECT_CONTACT_BENEFITS, PROCESS_STEPS } from "@/lib/business-data";
import { Reveal } from "@/components/Reveal";

export function ProcessSection() {
  return (
    <section className="border-y border-[#E3E7E4] bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Part 1: Come funziona */}
        <Reveal>
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-[#8CAEB1]" />
              <p className="text-xs font-semibold tracking-[0.08em] text-[#285965] uppercase">
                Come funziona
              </p>
            </div>
            <h2 className="mt-3 text-3xl font-bold text-[#202827] sm:text-4xl">
              Dal primo contatto alla valutazione del lavoro.
            </h2>
          </div>
        </Reveal>

        <ol className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
          {PROCESS_STEPS.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.05}>
              <li className="border-t border-[#8CAEB1]/60 pt-6">
                <span className="text-xs font-bold tracking-[0.08em] text-[#285965]">
                  {step.number}
                </span>
                <h3 className="mt-3 text-xl font-bold text-[#202827]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm font-normal leading-[1.65] text-[#777F7D]">
                  {step.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>

        {/* Part 2: Perché contattare direttamente */}
        <div className="mt-20 border-t border-[#E3E7E4] pt-16">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold tracking-[0.08em] text-[#285965] uppercase">
                  Rapporto diretto
                </p>
                <h2 className="mt-3 text-2xl font-bold text-[#202827] sm:text-3xl">
                  Perché contattare direttamente.
                </h2>
                <p className="mt-3 text-sm font-normal leading-[1.65] text-[#777F7D]">
                  Un confronto diretto permette di chiarire subito esigenze,
                  dettagli tecnici e modalità del lavoro.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2 lg:col-span-8">
                {DIRECT_CONTACT_BENEFITS.map((item) => (
                  <div
                    key={item.title}
                    className="border-l-2 border-[#8CAEB1] pl-5"
                  >
                    <h3 className="text-base font-bold text-[#202827]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-normal leading-[1.6] text-[#777F7D]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
