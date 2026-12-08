import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BUSINESS } from "@/lib/business-data";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCallBar } from "@/components/MobileCallBar";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Informativa sul trattamento dei dati personali di Ezzaari Riparazioni — Ferrara.",
};

export default function PrivacyPolicyPage() {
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
            Informativa sulla Privacy
          </h1>
          <p className="mt-2 text-sm text-[#202729]/65">
            Informativa ai sensi del Regolamento (UE) 2016/679 (GDPR)
          </p>

          <div className="mt-10 divide-y divide-[#E8ECEB] border-y border-[#E8ECEB] bg-white px-6 text-sm leading-relaxed text-[#202729]/85 sm:px-8">
            <section className="py-7">
              <h2 className="text-lg font-semibold text-[#202729]">
                1. Titolare del trattamento
              </h2>
              <p className="mt-2">
                <strong>{BUSINESS.name}</strong> — {BUSINESS.professional},{" "}
                {BUSINESS.fullAddress}. Email: {BUSINESS.email} — Telefono:{" "}
                {BUSINESS.phoneDisplay}.
              </p>
            </section>

            <section className="py-7">
              <h2 className="text-lg font-semibold text-[#202729]">
                2. Dati trattati e finalità
              </h2>
              <p className="mt-2">
                I dati eventualmente comunicati dall&apos;utente tramite
                telefonata, email o modulo di richiesta informazioni (nome,
                recapito telefonico, servizio richiesto e descrizione del
                problema) sono trattati esclusivamente per rispondere alle
                richieste di informazioni e formulare preventivi.
              </p>
            </section>

            <section className="py-7">
              <h2 className="text-lg font-semibold text-[#202729]">
                3. Conservazione dei dati
              </h2>
              <p className="mt-2">
                I dati sono conservati per il tempo strettamente necessario a
                gestire la richiesta di contatto o l&apos;eventuale incarico e
                per adempiere agli obblighi di legge applicabili.
              </p>
            </section>

            <section className="py-7">
              <h2 className="text-lg font-semibold text-[#202729]">
                4. Diritti dell&apos;interessato
              </h2>
              <p className="mt-2">
                Ai sensi degli artt. 15–22 del Regolamento (UE) 2016/679,
                l&apos;interessato può richiedere l&apos;accesso, la rettifica,
                la cancellazione o la limitazione del trattamento dei propri
                dati scrivendo a {BUSINESS.email}, oltre a proporre reclamo al
                Garante per la protezione dei dati personali.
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
