import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import { BUSINESS } from "@/lib/business-data";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCallBar } from "@/components/MobileCallBar";

export const metadata: Metadata = {
  title: "Informativa Privacy (Bozza Demo)",
  description:
    "Bozza dimostrativa di Informativa Privacy ai sensi del Regolamento UE 2016/679 (GDPR) da completare e confermare con il titolare prima della pubblicazione.",
};

export default function PrivacyPolicyPage() {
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
            Informativa sul trattamento dei dati personali
          </h1>
          <p className="mt-2 text-sm text-[#31536B]">
            Bozza predisposta ai sensi dell&apos;art. 13 del Regolamento (UE)
            2016/679 (GDPR) — Versione dimostrativa locale
          </p>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#D87942]/40 bg-[#D87942]/10 p-5 text-sm text-[#14283A]">
            <AlertTriangle
              className="mt-0.5 h-5 w-5 shrink-0 text-[#D87942]"
              aria-hidden="true"
            />
            <div>
              <p className="font-bold">
                Documento predisposto per la demo — Da completare con il titolare
              </p>
              <p className="mt-1 leading-relaxed text-[#252D33]/85">
                I campi contrassegnati da{" "}
                <strong className="font-semibold">[DA CONFERMARE CON IL TITOLARE]</strong>{" "}
                devono essere verificati e approvati dal titolare prima di
                qualsiasi pubblicazione online. In questa anteprima locale il
                modulo contatti non trasmette né memorizza dati su server
                esterni.
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-8 rounded-2xl border border-[#E8ECEF] bg-white p-6 text-sm leading-relaxed text-[#252D33]/90 sm:p-8">
            <section>
              <h2 className="text-lg font-bold text-[#14283A]">
                1. Titolare del trattamento
              </h2>
              <p className="mt-2">
                Denominazione indicata nella demo: <strong>{BUSINESS.name}</strong>{" "}
                ({BUSINESS.professional}), sede indicata in {BUSINESS.fullAddress}.
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5">
                <li>
                  Ragione sociale completa, forma giuridica, Partita IVA / Codice
                  Fiscale: <strong>[DA CONFERMARE CON IL TITOLARE]</strong>
                </li>
                <li>
                  Recapito email/PEC dedicato alle richieste privacy:{" "}
                  <strong>[DA CONFERMARE CON IL TITOLARE]</strong> (email
                  pubblica attualmente indicata: {BUSINESS.email})
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[#14283A]">
                2. Tipologia di dati trattati
              </h2>
              <p className="mt-2">
                In caso di attivazione del sito e del modulo di contatto, i dati
                raccolti volontariamente dall&apos;utente potranno includere:
                nome, numero di telefono, tipologia di intervento richiesto e
                contenuto del messaggio. Eventuali contatti telefonici o via
                email comportano il trattamento dei dati forniti direttamente
                dall&apos;interessato.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[#14283A]">
                3. Finalità e base giuridica del trattamento
              </h2>
              <p className="mt-2">
                I dati conferiti saranno trattati esclusivamente per rispondere
                alle richieste di informazioni, valutare l&apos;intervento
                idraulico richiesto e formulare eventuali preventivi (esecuzione
                di misure precontrattuali adottate su richiesta
                dell&apos;interessato, art. 6, par. 1, lett. b, GDPR).
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[#14283A]">
                4. Modalità di trattamento, fornitori e conservazione
              </h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-5">
                <li>
                  Modalità di ricezione del modulo (es. email diretta, servizio
                  SMTP o provider dedicato) e relativi responsabili del
                  trattamento (hosting, posta elettronica):{" "}
                  <strong>[DA CONFERMARE CON IL TITOLARE]</strong>
                </li>
                <li>
                  Tempi di conservazione dei dati raccolti tramite modulo o
                  richiesta di preventivo:{" "}
                  <strong>[DA CONFERMARE CON IL TITOLARE]</strong>
                </li>
                <li>
                  Eventuale trasferimento di dati extra-UE in base al fornitore
                  di hosting/email scelto:{" "}
                  <strong>[DA CONFERMARE CON IL TITOLARE]</strong>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[#14283A]">
                5. Diritti dell&apos;interessato
              </h2>
              <p className="mt-2">
                Ai sensi degli artt. 15–22 del Regolamento (UE) 2016/679,
                l&apos;interessato ha il diritto di chiedere l&apos;accesso ai
                propri dati personali, la rettifica, la cancellazione, la
                limitazione del trattamento, l&apos;opposizione al trattamento e
                la portabilità dei dati, oltre al diritto di proporre reclamo al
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
