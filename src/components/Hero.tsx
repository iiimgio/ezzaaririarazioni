"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, MapPin, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business-data";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[86svh] w-full items-end overflow-hidden bg-[#202725] lg:max-h-[900px]"
    >
      {/* Full-width edge-to-edge architectural photograph */}
      <Image
        src="/images/editorial-bathroom-design.jpg"
        alt="Bagno contemporaneo con rubinetteria cromata, lavabo in ceramica e box doccia in vetro (foto illustrativa)"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[70%_center] sm:object-center"
      />

      {/* Directional contrast scrim protecting text over the left and bottom */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#202725]/88 via-[#202725]/55 to-[#202725]/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#202725]/80 via-transparent to-[#202725]/35"
      />

      {/* Editorial Hero Composition */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-36 pb-14 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-medium tracking-[0.2em] text-[#F7F7F3]/80 uppercase">
            Ferrara · Interventi idraulici
          </p>

          <h1
            id="contenuto-principale"
            tabIndex={-1}
            className="mt-4 text-4xl font-medium tracking-tight text-white outline-none sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]"
          >
            Un problema idraulico? Parliamone.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F7F7F3]/90 sm:text-lg">
            Riparazioni, impianti e lavori per il bagno a {BUSINESS.areaServed}.
            Contatta direttamente {BUSINESS.professional} per descrivere il tuo
            intervento.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-13 items-center justify-center gap-2.5 bg-[#244A48] px-7 py-3.5 text-base font-medium text-white transition-colors hover:bg-[#1B3937]"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Chiama {BUSINESS.phoneDisplay}</span>
            </a>

            <Link
              href="#servizi"
              className="inline-flex min-h-13 items-center justify-center gap-2 border border-white/35 bg-[#202725]/35 px-7 py-3.5 text-base font-medium text-white transition-colors hover:bg-white/15"
            >
              <span>Esplora i servizi</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <p className="mt-8 inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#F7F7F3]/75">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              Operativo a {BUSINESS.areaServed} · {BUSINESS.streetAddress}
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
