"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, MapPin, Phone, Wrench } from "lucide-react";
import { BUSINESS } from "@/lib/business-data";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#E8ECEF] bg-[#F7F7F4]"
    >
      {/* Subtle architectural background line accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] bg-[#14283A] lg:block"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-22">
        {/* Left Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 lg:pr-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E8ECEF] bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#31536B] shadow-2xs">
            <MapPin className="h-3.5 w-3.5 text-[#D87942]" aria-hidden="true" />
            <span>{BUSINESS.areaServed} · {BUSINESS.streetAddress}</span>
          </div>

          <h1
            id="contenuto-principale"
            tabIndex={-1}
            className="mt-6 text-4xl font-extrabold tracking-tight text-[#14283A] outline-none sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
          >
            Interventi idraulici a{" "}
            <span className="text-[#31536B]">Ferrara</span> e dintorni.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#252D33]/85 sm:text-lg">
            Riparazioni, ricerca perdite e lavori idraulici per la tua casa.
            Contattami per descrivere il problema e richiedere un preventivo.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-xl bg-[#D87942] px-6 py-3.5 text-base font-bold text-white shadow-sm transition-all hover:bg-[#C26530] active:translate-y-px"
            >
              <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Chiama ora · {BUSINESS.phoneDisplay}</span>
            </a>

            <a
              href="#servizi"
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-[#14283A]/20 bg-white px-6 py-3.5 text-base font-semibold text-[#14283A] transition-colors hover:border-[#14283A]/40 hover:bg-[#E8ECEF]/50"
            >
              <span>Scopri i servizi</span>
              <ArrowDownRight className="h-4 w-4 text-[#31536B]" aria-hidden="true" />
            </a>
          </div>

          {/* Grounded verified info bar */}
          <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-[#E8ECEF] pt-6 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold tracking-wider text-[#31536B] uppercase">
                Referente diretto
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#14283A]">
                {BUSINESS.professional}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wider text-[#31536B] uppercase">
                Area operativa
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#14283A]">
                {BUSINESS.areaServed}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wider text-[#31536B] uppercase">
                Sede indicata
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#14283A]">
                {BUSINESS.streetAddress}
              </dd>
            </div>
          </dl>
        </motion.div>

        {/* Right Visual Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <figure className="relative overflow-hidden rounded-2xl border border-[#E8ECEF] bg-[#14283A] shadow-xl lg:border-white/15">
            <div className="relative aspect-[4/3] w-full sm:aspect-[16/11] lg:aspect-[4/5]">
              <Image
                src="/images/hero-plumbing.jpg"
                alt="Chiavi giratubi professionali applicate a un raccordo idraulico metallico durante una riparazione"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#14283A]/85 via-[#14283A]/15 to-transparent"
              />
            </div>

            <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#D87942] uppercase">
                <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Immagine illustrativa del settore</span>
              </div>
              <p className="mt-1.5 text-sm leading-snug text-[#F7F7F4]/95">
                Riparazioni idrauliche, sanitari, box doccia, boiler e rifacimento
                bagno per abitazioni a {BUSINESS.areaServed}.
              </p>
            </figcaption>
          </figure>
        </motion.div>
      </div>
    </section>
  );
}
