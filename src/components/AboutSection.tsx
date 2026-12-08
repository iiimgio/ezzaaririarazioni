import { Camera, MapPin, Phone, UserCheck } from "lucide-react";
import { BUSINESS } from "@/lib/business-data";
import { Reveal } from "@/components/Reveal";

export function AboutSection() {
  return (
    <section
      id="chi-siamo"
      className="border-y border-[#E8ECEF] bg-white py-18 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Authentic Owner Photo Placeholder */}
        <Reveal className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border-2 border-dashed border-[#31536B]/35 bg-[#F7F7F4] p-8 sm:p-10">
            <div className="flex aspect-[4/5] flex-col items-center justify-center text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#14283A] text-[#F7F7F4] shadow-sm">
                <Camera className="h-7 w-7 text-[#D87942]" aria-hidden="true" />
              </span>

              <p className="mt-5 text-xs font-bold tracking-[0.14em] text-[#31536B] uppercase">
                Spazio fotografico predisposto
              </p>

              <h3 className="mt-2 text-lg font-bold text-[#14283A]">
                Fotografia autentica del titolare
              </h3>

              <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-[#252D33]/75">
                Area riservata a un ritratto reale di {BUSINESS.professional} o
                a uno scatto autentico sul lavoro, da inserire solo con
                materiale fornito e approvato dal titolare.
              </p>

              <div className="mt-6 rounded-lg border border-[#E8ECEF] bg-white px-4 py-2 text-xs font-medium text-[#31536B]">
                Nessuna foto stock o ritratto simulato utilizzato
              </div>
            </div>
          </div>
        </Reveal>

        {/* Simple, Human Presentation Using Only Verified Facts */}
        <Reveal delay={0.08} className="lg:col-span-7">
          <p className="text-xs font-bold tracking-[0.14em] text-[#D87942] uppercase">
            Chi siamo
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#14283A] sm:text-4xl">
            Un punto di riferimento diretto a Ferrara.
          </h2>

          <div className="mt-5 space-y-4 text-base leading-relaxed text-[#252D33]/85">
            <p>
              <strong className="font-semibold text-[#14283A]">
                {BUSINESS.name}
              </strong>{" "}
              è l&apos;attività idraulica di{" "}
              <strong className="font-semibold text-[#14283A]">
                {BUSINESS.professional}
              </strong>
              , con sede in {BUSINESS.fullAddress}, dedicata a interventi
              idraulici e lavori domestici a {BUSINESS.areaServed}.
            </p>
            <p>
              Quando si presenta una perdita, uno scarico intasato o la
              necessità di sostituire sanitari, box doccia o boiler, avere un
              contatto chiaro e diretto rende più semplice spiegare il problema
              e organizzare l&apos;intervento.
            </p>
            <p>
              Puoi telefonare o scrivere una richiesta descrivendo il guasto o
              il lavoro da realizzare in casa, per ricevere informazioni e
              richiedere un preventivo.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3.5 rounded-xl border border-[#E8ECEF] bg-[#F7F7F4] p-4">
              <UserCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-[#D87942]"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-bold text-[#14283A]">
                  {BUSINESS.professional}
                </p>
                <p className="mt-0.5 text-xs text-[#31536B]">
                  Professionista di riferimento
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-xl border border-[#E8ECEF] bg-[#F7F7F4] p-4">
              <MapPin
                className="mt-0.5 h-5 w-5 shrink-0 text-[#D87942]"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-bold text-[#14283A]">
                  {BUSINESS.areaServed}
                </p>
                <p className="mt-0.5 text-xs text-[#31536B]">
                  {BUSINESS.streetAddress}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-7">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-[#14283A] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#31536B]"
            >
              <Phone className="h-4 w-4 text-[#D87942]" aria-hidden="true" />
              <span>Parla direttamente al {BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
