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
      className="relative flex min-h-[78svh] w-full items-end overflow-hidden bg-[#202725] sm:min-h-[82svh] lg:max-h-[840px]"
    >
      {/* Clean bright full-width architectural photograph */}
      <Image
        src="/images/gallery-bathroom.webp"
        alt="Ambiente bagno moderno con box doccia in vetro e sanitari (immagine illustrativa)"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Light bottom scrim only for clean readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#202725]/80 via-[#202725]/35 to-[#202725]/10"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-28 pb-14 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-medium tracking-[0.16em] text-[#F7F7F3]/85 uppercase">
            {BUSINESS.areaServed} · Idraulica
          </p>

          <h1
            id="contenuto-principale"
            tabIndex={-1}
            className="mt-4 font-[family-name:var(--font-inter)] text-4xl font-semibold tracking-tight text-white outline-none sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]"
          >
            Interventi idraulici a Ferrara.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F7F7F3]/90 sm:text-lg">
            Riparazioni, installazioni e lavori per il bagno. Contatta
            direttamente {BUSINESS.name} per informazioni e preventivi.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-13 items-center justify-center gap-2.5 bg-[#244A48] px-7 py-3.5 text-base font-medium text-white transition-colors hover:bg-[#1B3937]"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Chiama ora · {BUSINESS.phoneDisplay}</span>
            </a>

            <Link
              href="#servizi"
              className="inline-flex min-h-13 items-center justify-center gap-2 border border-white/40 bg-white/10 px-7 py-3.5 text-base font-medium text-white backdrop-blur-xs transition-colors hover:bg-white/20"
            >
              <span>Scopri i servizi</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
