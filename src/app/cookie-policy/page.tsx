import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCallBar } from "@/components/MobileCallBar";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Informativa sull'utilizzo dei cookie sul sito di Ezzaari Riparazioni — Ferrara.",
};

export default function CookiePolicyPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-[#F7F7F4] py-16 sm:py-24">
        <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#173C43] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Torna alla home</span>
          </Link>

          <h1
            id="contenuto-principale"
            tabIndex={-1}
            className="mt-4 text-3xl font-semibold text-[#202729] outline-none sm:text-4xl"
          >
            Cookie Policy
          </h1>
          <p className="mt-2 text-sm text-[#202729]/65">
            Informazioni sull&apos;utilizzo dei cookie su questo sito.
          </p>

          <div className="mt-10 divide-y divide-[#E8ECEB] border-y border-[#E8ECEB] bg-white px-6 text-sm leading-relaxed text-[#202729]/85 sm:px-8">
            <section className="py-7">
              <h2 className="text-lg font-semibold text-[#202729]">
                1. Tipologia di cookie utilizzati
              </h2>
              <p className="mt-2">
                Questo sito non utilizza cookie di profilazione, cookie
                pubblicitari o strumenti di tracciamento di terze parti. Il link
                alle indicazioni stradali apre Google Maps in una scheda esterna
                solo su scelta dell&apos;utente.
              </p>
            </section>

            <section className="py-7">
              <h2 className="text-lg font-semibold text-[#202729]">
                2. Gestione dei cookie dal browser
              </h2>
              <p className="mt-2">
                L&apos;utente può gestire o disabilitare i cookie in qualsiasi
                momento tramite le impostazioni del proprio browser.
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
      <MobileCallBar />
    </>
  );
}
