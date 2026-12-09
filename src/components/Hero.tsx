"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business-data";

export function Hero() {
  return (
    <section
      id="home"
      className="border-b border-[#E3E7E4] bg-[#FAFAF7]"
    >
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Text & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-6 bg-[#8CAEB1]"
              />
              <p className="text-xs font-semibold tracking-[0.08em] text-[#285965] uppercase">
                Ferrara · Riparazioni idrauliche
              </p>
            </div>

            <h1
              id="contenuto-principale"
              tabIndex={-1}
              className="mt-5 text-[2.2rem] font-extrabold leading-[1.09] tracking-[-0.03em] text-[#202827] outline-none sm:text-[2.9rem] lg:text-[3.35rem]"
            >
              Il tuo impianto idraulico, in buone mani.
            </h1>

            <p className="mt-5 max-w-lg text-base font-normal leading-[1.65] text-[#777F7D] sm:text-[17px]">
              Riparazioni, installazioni e interventi per la casa. Parla
              direttamente con {BUSINESS.professional} e descrivi il lavoro di
              cui hai bisogno.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg bg-[#183D46] px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-[#285965]"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Chiama Abdellatif</span>
              </a>

              <Link
                href="#servizi"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#202827]/18 bg-white px-7 py-3 text-sm font-semibold text-[#202827] transition-colors hover:border-[#183D46] hover:text-[#183D46]"
              >
                Scopri i servizi
              </Link>
            </div>

            <p className="mt-7 text-sm font-medium text-[#777F7D]">
              {BUSINESS.areaServed} · {BUSINESS.streetAddress}
            </p>
          </motion.div>

          {/* Right Column: Clean Editorial Plumbing Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F0F2EF] shadow-[0_12px_32px_rgba(24,61,70,0.08)] sm:aspect-[16/11] lg:aspect-[5/4]">
              <Image
                src="/images/gallery-bathroom.webp"
                alt="Ambiente bagno contemporaneo con box doccia in vetro e sanitari (immagine illustrativa del settore)"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
