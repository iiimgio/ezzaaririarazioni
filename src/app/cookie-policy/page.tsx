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
      <main className="flex-1 bg-[#F7F7F3] pt-28 pb-16 sm:pt-32 sm:pb-24">
        <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#244A48] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Torna alla home</span>
          </Link>

          <h1
            id="contenuto-principale"
            tabIndex={-1}
            className="mt-4 text-3xl font-medium text-[#202725] outline-none sm:text-4xl"
          >
            Cookie Policy
          </h1>
          <p className="mt-2 text-sm text-[#69716D]">
            Informativa coerente con gli strumenti attualmente presenti in
            questa anteprima.
          </p>

          <div className="mt-10 divide-y divide-[#D9DEDA] border-y border-[#D9DEDA] bg-white px-6 text-sm leading-relaxed text-[#69716D] sm:px-8">
            <section className="py-7">
              <h2 className="text-lg font-medium text-[#202725]">
                1. Cookie e strumenti attivi
              </h2>
              <p className="mt-2">
                Questa anteprima non utilizza cookie di profilazione, cookie
                pubblicitari o sistemi di analytics di terze parti. Per
                visualizzare la zona di Ferrara è integrata una mappa
                OpenStreetMap; il link alle indicazioni stradali apre Google
                Maps in una nuova scheda solo su azione esplicita dell&apos;utente.
              </p>
            </section>

            <section className="py-7">
              <h2 className="text-lg font-medium text-[#202725]">
                2. Eventuali integrazioni future
              </h2>
              <p className="mt-2">
                Qualora in fase di pubblicazione definitiva venissero introdotti
                servizi che installano cookie non tecnici, questa pagina dovrà
                essere aggiornata con l&apos;elenco dettagliato e affiancata da
                un sistema di gestione del consenso conforme alla normativa:{" "}
                <strong className="text-[#202725]">
                  [DA CONFERMARE CON IL TITOLARE]
                </strong>
                .
              </p>
            </section>

            <section className="py-7">
              <h2 className="text-lg font-medium text-[#202725]">
                3. Gestione dal browser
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
