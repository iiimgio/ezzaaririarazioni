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
      className="border-b border-[#E2E6E2] bg-[#FAFAF8]"
    >
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Structured Architectural Content */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-[0.08em] text-[#285B63] uppercase">
              Idraulico a Ferrara e dintorni
            </p>

            <h1
              id="contenuto-principale"
              tabIndex={-1}
              className="mt-4 text-[2.25rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#202522] outline-none sm:text-5xl lg:text-[3.65rem]"
            >
              Interventi idraulici.
              <br />
              Fatti con cura.
            </h1>

            <p className="mt-6 max-w-xl text-base font-normal leading-[1.65] text-[#707772] sm:text-lg">
              Riparazioni, ricerca perdite e installazioni per la tua casa.
              Contatta direttamente {BUSINESS.professional} per descrivere il
              lavoro e richiedere informazioni.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 bg-[#285B63] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1F484F]"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Chiama ora</span>
              </a>

              <Link
                href="#servizi"
                className="inline-flex min-h-12 items-center justify-center border border-[#202522]/20 bg-white px-7 py-3 text-sm font-semibold text-[#202522] transition-colors hover:border-[#285B63] hover:text-[#285B63]"
              >
                Scopri i servizi
              </Link>
            </div>

            <p className="mt-7 text-sm font-medium text-[#707772]">
              {BUSINESS.areaServed} · {BUSINESS.streetAddress}
            </p>
          </motion.div>

          {/* Right Column: Clean Vertical Architectural Plumbing Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <figure>
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F0F2EF] sm:aspect-[16/11] lg:aspect-[4/5]">
                <Image
                  src="/images/gallery-sanitari.jpg"
                  alt="Dettaglio di miscelatore moderno in acciaio spazzolato su lavabo in ceramica (foto illustrativa)"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="mt-2.5 text-xs font-normal text-[#707772]">
                Immagine illustrativa del settore · Rubinetteria e sanitari
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
