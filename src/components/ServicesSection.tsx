import {
  Bath,
  Check,
  Droplets,
  Flame,
  Hammer,
  PanelTop,
  Phone,
  Waves,
} from "lucide-react";
import {
  BUSINESS,
  PUBLISHED_SERVICES_LIST,
  SERVICES,
  type ServiceItem,
} from "@/lib/business-data";
import { Reveal } from "@/components/Reveal";

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  const cls = "h-5 w-5 text-[#14283A]";
  switch (icon) {
    case "droplets":
      return <Droplets className={cls} aria-hidden="true" />;
    case "waves":
      return <Waves className={cls} aria-hidden="true" />;
    case "bath":
      return <Bath className={cls} aria-hidden="true" />;
    case "panel":
      return <PanelTop className={cls} aria-hidden="true" />;
    case "flame":
      return <Flame className={cls} aria-hidden="true" />;
    case "hammer":
      return <Hammer className={cls} aria-hidden="true" />;
  }
}

export function ServicesSection() {
  return (
    <section id="servizi" className="bg-[#F7F7F4] py-18 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.14em] text-[#D87942] uppercase">
                Servizi idraulici
              </p>
              <h2 className="mt-3 text-3xl font-extrabold text-[#14283A] sm:text-4xl">
                Interventi concreti per impianti e bagno.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#252D33]/80">
                Dalla ricerca di una perdita fino al montaggio dei sanitari o
                alla ristrutturazione completa del bagno, ogni lavoro viene
                definito chiaramente in base alle esigenze dell&apos;abitazione.
              </p>
            </div>

            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-lg border border-[#14283A] px-4 py-2.5 text-sm font-semibold text-[#14283A] transition-colors hover:bg-[#14283A] hover:text-white md:self-auto"
            >
              <Phone className="h-4 w-4 text-[#D87942]" aria-hidden="true" />
              <span>Richiedi un preventivo</span>
            </a>
          </div>
        </Reveal>

        {/* 6 Organized Services Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 0.05}>
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#E8ECEF] bg-white p-6 transition-all hover:border-[#31536B]/40 hover:shadow-md">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8ECEF]/80 transition-colors group-hover:bg-[#D87942]/15">
                      <ServiceIcon icon={service.icon} />
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#31536B]/70">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-[#14283A]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#252D33]/80">
                    {service.summary}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-[#E8ECEF] pt-4 text-xs font-medium text-[#31536B]">
                  {service.scope.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D87942]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Compact Published Scope Summary */}
        <Reveal delay={0.12}>
          <div className="mt-10 rounded-2xl border border-[#E8ECEF] bg-[#E8ECEF]/50 p-6 sm:p-7">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h3 className="text-sm font-bold tracking-wide text-[#14283A] uppercase">
                  Ambiti di intervento pubblicati da {BUSINESS.name}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {PUBLISHED_SERVICES_LIST.map((label) => (
                    <li
                      key={label}
                      className="rounded-full border border-[#31536B]/20 bg-white px-3.5 py-1 text-xs font-medium text-[#14283A]"
                    >
                      {label}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#D87942] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#C26530]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Chiama {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
