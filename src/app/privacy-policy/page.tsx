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
    "Informativa sul trattamento dei dati personali predisposta per Ezzaari Riparazioni (Ferrara), con dati da confermare con il titolare.",
};

export default function PrivacyPolicyPage() {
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
            Informativa sulla Privacy
          </h1>
          <p className="mt-2 text-sm text-[#69716D]">
            Schema informativo predisposto ai sensi dell&apos;art. 13 del
            Regolamento (UE) 2016/679 — Da completare con il titolare prima
            della pubblicazione ufficiale.
          </p>

          <div className="mt-8 border-l-2 border-[#244A48] bg-white p-6 text-sm leading-relaxed text-[#69716D]">
            <p className="font-medium text-[#202725]">
              Informazioni da verificare prima della messa online
            </p>
            <p className="mt-1.5">
              I campi contrassegnati con{" "}
              <strong className="text-[#202725]">
                [DA CONFERMARE CON IL TITOLARE]
              </strong>{" "}
              vanno completati e approvati dal titolare. In questa anteprima il
              modulo di contatto non trasmette né memorizza dati su server
              esterni.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[#D9DEDA] border-y border-[#D9DEDA] bg-white px-6 text-sm leading-relaxed text-[#69716D] sm:px-8">
            <section className="py-7">
              <h2 className="text-lg font-medium text-[#202725]">
                1. Titolare del trattamento
              </h2>
              <p className="mt-2">
                Attività indicata:{" "}
                <strong className="text-[#202725]">{BUSINESS.name}</strong> (
                {BUSINESS.professional}), {BUSINESS.fullAddress}.
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5">
                <li>
                  Ragione sociale completa, forma giuridica, Partita IVA e
                  Codice Fiscale:{" "}
                  <strong className="text-[#202725]">
                    [DA CONFERMARE CON IL TITOLARE]
                  </strong>
                </li>
                <li>
                  Recapito email/PEC per richieste privacy:{" "}
                  <strong className="text-[#202725]">
                    [DA CONFERMARE CON IL TITOLARE]
                  </strong>{" "}
                  (email indicata: {BUSINESS.email})
                </li>
              </ul>
            </section>

            <section className="py-7">
              <h2 className="text-lg font-medium text-[#202725]">
                2. Dati trattati e finalità
              </h2>
              <p className="mt-2">
                Una volta attivato il modulo contatti, i dati forniti
                volontariamente (nome, telefono, servizio richiesto e
                descrizione del problema) verranno trattati esclusivamente per
                rispondere alle richieste di informazioni e preventivi.
              </p>
            </section>

            <section className="py-7">
              <h2 className="text-lg font-medium text-[#202725]">
                3. Fornitori e tempi di conservazione
              </h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-5">
                <li>
                  Fornitore di hosting, servizio email e sistema di invio
                  modulo:{" "}
                  <strong className="text-[#202725]">
                    [DA CONFERMARE CON IL TITOLARE]
                  </strong>
                </li>
                <li>
                  Tempi di conservazione dei dati:{" "}
                  <strong className="text-[#202725]">
                    [DA CONFERMARE CON IL TITOLARE]
                  </strong>
                </li>
              </ul>
            </section>

            <section className="py-7">
              <h2 className="text-lg font-medium text-[#202725]">
                4. Diritti dell&apos;interessato
              </h2>
              <p className="mt-2">
                L&apos;interessato potrà esercitare i diritti previsti dagli
                artt. 15–22 del Regolamento (UE) 2016/679 (accesso, rettifica,
                cancellazione, limitazione, opposizione e reclamo al Garante per
                la protezione dei dati personali) rivolgendosi ai recapiti
                confermati dal titolare.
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
