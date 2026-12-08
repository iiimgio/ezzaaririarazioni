"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business-data";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[78svh] w-full items-end overflow-hidden bg-[#202729] sm:min-h-[84svh] lg:max-h-[860px]"
    >
      {/* Edge-to-edge full-width photograph */}
      <Image
        src="/images/gallery-bathroom.webp"
        alt="Ambiente bagno moderno con box doccia in vetro e sanitari (immagine illustrativa del settore)"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Subtle scrim solely for crisp text readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#202729]/85 via-[#202729]/45 to-[#202729]/20"
      />

      {/* Editorial Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-32 pb-14 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-medium tracking-[0.16em] text-[#F7F7F4]/85 uppercase">
            {BUSINESS.areaServed} · Idraulica
          </p>

          <h1
            id="contenuto-principale"
            tabIndex={-1}
            className="mt-4 text-4xl font-semibold tracking-tight text-white outline-none sm:text-5xl lg:text-[4rem] lg:leading-[1.06]"
          >
            Interventi idraulici a Ferrara.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F7F7F4]/90 sm:text-lg">
            Riparazioni, installazioni e lavori per il bagno. Contatta
            direttamente {BUSINESS.name} per informazioni e preventivi.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-13 items-center justify-center gap-2.5 bg-[#173C43] px-7 py-3.5 text-base font-medium text-white transition-colors hover:bg-[#102D33]"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Chiama ora · {BUSINESS.phoneDisplay}</span>
            </a>

            <a
              href="#servizi"
              className="inline-flex min-h-13 items-center justify-center gap-2 border border-white/40 bg-white/10 px-7 py-3.5 text-base font-medium text-white backdrop-blur-xs transition-colors hover:bg-white/20"
            >
              <span>Scopri i servizi</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
