import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_URL } from "@/lib/business-data";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCallBar } from "@/components/MobileCallBar";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Informativa sull'utilizzo dei cookie sul sito di Ezzaari Riparazioni — Ferrara.",
  alternates: {
    canonical: `${SITE_URL}/cookie-policy`,
  },
};

export default function CookiePolicyPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-[#FAFAF7] py-16 sm:py-24">
        <article className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#183D46] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Torna alla home</span>
          </Link>

          <h1
            id="contenuto-principale"
            tabIndex={-1}
            className="mt-4 text-3xl font-extrabold text-[#202827] outline-none sm:text-4xl"
          >
            Cookie Policy
          </h1>
          <p className="mt-2 text-sm text-[#777F7D]">
            Informazioni sugli strumenti tecnici utilizzati da questo sito.
          </p>

          <div className="mt-10 divide-y divide-[#E3E7E4] rounded-xl border border-[#E3E7E4] bg-white px-6 text-sm leading-relaxed text-[#777F7D] sm:px-8">
            <section className="py-7">
              <h2 className="text-lg font-bold text-[#202827]">
                1. Cookie e servizi presenti
              </h2>
              <p className="mt-2">
                Questo sito non utilizza cookie di profilazione, cookie
                pubblicitari o sistemi di tracciamento analitico di terze parti.
                I font tipografici sono inclusi localmente al momento della
                compilazione senza richieste a server esterni. Nella pagina
                Contatti è presente una mappa OpenStreetMap e un collegamento
                esterno verso Google Maps che si apre solo su scelta
                dell&apos;utente.
              </p>
            </section>

            <section className="py-7">
              <h2 className="text-lg font-bold text-[#202827]">
                2. Gestione dal browser
              </h2>
              <p className="mt-2">
                È sempre possibile controllare, limitare o eliminare i cookie
                attraverso le impostazioni del proprio browser.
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
