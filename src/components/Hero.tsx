"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business-data";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[72svh] w-full items-end overflow-hidden bg-[#202725] sm:min-h-[78svh] lg:max-h-[780px]"
    >
      {/* Clean, bright full-width architectural photograph */}
      <Image
        src="/images/gallery-bathroom.webp"
        alt="Ambiente bagno moderno luminoso con box doccia in vetro e sanitari (foto illustrativa)"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Light, restrained bottom scrim preserving natural brightness */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#202725]/72 via-[#202725]/24 to-transparent"
      />

      {/* Contained, minimal typographic block with generous breathing room */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-36 pb-12 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-lg"
        >
          <p className="text-[11px] font-medium tracking-[0.2em] text-[#F7F7F3]/85 uppercase">
            Ferrara · Riparazioni idrauliche
          </p>

          <h1
            id="contenuto-principale"
            tabIndex={-1}
            className="mt-3 text-3xl font-medium tracking-tight text-white outline-none sm:text-4xl lg:text-[3.1rem] lg:leading-[1.1]"
          >
            Interventi idraulici, senza complicazioni.
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-[#F7F7F3]/90 sm:text-base">
            Riparazioni e installazioni per la casa. Contatta direttamente{" "}
            {BUSINESS.professional}.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-12 items-center justify-center gap-2.5 bg-[#244A48] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1B3937]"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Chiama ora · {BUSINESS.phoneDisplay}</span>
            </a>

            <Link
              href="#servizi"
              className="inline-flex min-h-12 items-center justify-center gap-2 border border-white/45 bg-[#202725]/25 px-6 py-3 text-sm font-medium text-white backdrop-blur-xs transition-colors hover:bg-white/15"
            >
              <span>Scopri i servizi</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
