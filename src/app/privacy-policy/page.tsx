import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BUSINESS, SITE_URL } from "@/lib/business-data";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCallBar } from "@/components/MobileCallBar";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Informativa sul trattamento dei dati personali per Ezzaari Riparazioni — Ferrara.",
  alternates: {
    canonical: `${SITE_URL}/privacy-policy`,
  },
};

export default function PrivacyPolicyPage() {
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
            Informativa sulla Privacy
          </h1>
          <p className="mt-2 text-sm text-[#777F7D]">
            Informazioni sul trattamento dei dati personali raccolti tramite i
            canali di contatto del sito.
          </p>

          <div className="mt-10 divide-y divide-[#E3E7E4] rounded-xl border border-[#E3E7E4] bg-white px-6 text-sm leading-relaxed text-[#777F7D] sm:px-8">
            <section className="py-7">
              <h2 className="text-lg font-bold text-[#202827]">
                1. Riferimenti di contatto
              </h2>
              <p className="mt-2">
                <strong className="font-semibold text-[#202827]">
                  {BUSINESS.name}
                </strong>{" "}
                — {BUSINESS.professional}, {BUSINESS.fullAddress}. Telefono:{" "}
                {BUSINESS.phoneDisplay} · Email: {BUSINESS.email}.
              </p>
            </section>

            <section className="py-7">
              <h2 className="text-lg font-bold text-[#202827]">
                2. Dati comunicati volontariamente
              </h2>
              <p className="mt-2">
                Questo sito non memorizza dati personali su database proprietari.
                I dati eventualmente comunicati dall&apos;utente tramite
                telefonata o email inviata volontariamente (nome, recapito,
                località, tipo di intervento e descrizione del problema) vengono
                utilizzati per rispondere alle richieste di informazioni e
                valutare gli interventi richiesti.
              </p>
            </section>

            <section className="py-7">
              <h2 className="text-lg font-bold text-[#202827]">
                3. Diritti dell&apos;interessato
              </h2>
              <p className="mt-2">
                L&apos;interessato può richiedere in qualsiasi momento
                informazioni, rettifica o cancellazione dei propri dati
                scrivendo a{" "}
                <a
                  href={BUSINESS.emailHref}
                  className="font-semibold text-[#183D46] underline"
                >
                  {BUSINESS.email}
                </a>
                , fatto salvo il diritto di rivolgersi al Garante per la
                protezione dei dati personali.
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
