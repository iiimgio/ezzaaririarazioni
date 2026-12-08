import { Phone } from "lucide-react";
import { BUSINESS, WHY_CONTACT_POINTS } from "@/lib/business-data";
import { Reveal } from "@/components/Reveal";

export function WhyContactSection() {
  return (
    <section className="bg-[#14283A] py-18 text-[#F7F7F4] sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.14em] text-[#D87942] uppercase">
              Come richiedere un intervento
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
              Perché contattare direttamente il professionista.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#E8ECEF]/85">
              Un confronto diretto fin dalla prima telefonata aiuta a capire
              subito di che lavoro si tratta e a procedere con ordine, senza
              passaggi inutili.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {WHY_CONTACT_POINTS.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.07}>
              <div className="flex h-full flex-col rounded-2xl border border-white/12 bg-[#31536B]/30 p-6 sm:p-7">
                <span className="font-mono text-sm font-bold text-[#D87942]">
                  {item.step}
                </span>
                <h3 className="mt-4 text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#E8ECEF]/85">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.14}>
          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl border border-white/12 bg-white/5 p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="text-lg font-bold text-white sm:text-xl">
                Hai una perdita o un lavoro idraulico da pianificare a Ferrara?
              </h3>
              <p className="mt-1 text-sm text-[#E8ECEF]/80">
                Descrivi brevemente il problema al telefono o tramite il modulo
                contatti per richiedere informazioni e preventivo.
              </p>
            </div>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2.5 rounded-xl bg-[#D87942] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#C26530]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Chiama {BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
