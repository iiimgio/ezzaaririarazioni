import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCallBar } from "@/components/MobileCallBar";

export const metadata: Metadata = {
  title: "Cookie Policy (Bozza Demo)",
  description:
    "Informativa sui cookie per la demo di Ezzaari Riparazioni: nessun cookie di profilazione o tracciamento di terze parti attivo.",
};

export default function CookiePolicyPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-[#F7F7F4] py-14 sm:py-20">
        <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#31536B] hover:text-[#14283A]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Torna alla home</span>
          </Link>

          <h1
            id="contenuto-principale"
            tabIndex={-1}
            className="mt-4 text-3xl font-extrabold text-[#14283A] outline-none sm:text-4xl"
          >
            Cookie Policy
          </h1>
          <p className="mt-2 text-sm text-[#31536B]">
            Informativa tecnica sui cookie — Versione dimostrativa locale
          </p>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#31536B]/25 bg-white p-5 text-sm text-[#14283A]">
            <ShieldCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-[#31536B]"
              aria-hidden="true"
            />
            <div>
              <p className="font-bold">
                Nessun cookie di profilazione o tracciamento attivo
              </p>
              <p className="mt-1 leading-relaxed text-[#252D33]/85">
                Questa versione dimostrativa non installa cookie di
                profilazione, non utilizza sistemi di analytics di terze parti e
                non incorpora mappe o widget esterni che rilasciano cookie di
                tracciamento. Il link a Google Maps apre il servizio esterno
                solo su scelta esplicita dell&apos;utente.
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-6 rounded-2xl border border-[#E8ECEF] bg-white p-6 text-sm leading-relaxed text-[#252D33]/90 sm:p-8">
            <section>
              <h2 className="text-lg font-bold text-[#14283A]">
                1. Cookie tecnici
              </h2>
              <p className="mt-2">
                Il sito utilizza esclusivamente funzionalità tecniche necessarie
                al caricamento e alla navigazione delle pagine. Secondo le Linee
                Guida del Garante per la protezione dei dati personali, i soli
                cookie tecnici non richiedono un banner di consenso preventivo.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[#14283A]">
                2. Eventuali strumenti futuri da concordare con il titolare
              </h2>
              <p className="mt-2">
                Qualora in fase di pubblicazione definitiva il titolare
                decidesse di integrare servizi esterni — ad esempio mappa Google
                Maps incorporata, strumenti di statistica (es. Google Analytics)
                o widget di terze parti — sarà necessario:
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5">
                <li>
                  Aggiornare l&apos;elenco dettagliato dei cookie e dei relativi
                  tempi di conservazione{" "}
                  <strong>[DA CONFERMARE CON IL TITOLARE]</strong>;
                </li>
                <li>
                  Implementare un banner di gestione del consenso conforme al
                  GDPR con blocco preventivo dei cookie non tecnici e
                  possibilità di modifica o revoca in qualsiasi momento.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[#14283A]">
                3. Gestione dei cookie dal browser
              </h2>
              <p className="mt-2">
                L&apos;utente può comunque gestire o disabilitare i cookie in
                qualsiasi momento tramite le impostazioni del proprio browser.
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
