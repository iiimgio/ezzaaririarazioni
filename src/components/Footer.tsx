import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/lib/business-data";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#14283A] pb-24 text-[#E8ECEF] md:pb-12">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Demo Note */}
          <div className="md:col-span-5">
            <p className="font-[family-name:var(--font-jakarta)] text-lg font-extrabold text-white">
              {BUSINESS.name}
            </p>
            <p className="mt-1 text-sm text-[#E8ECEF]/80">
              {BUSINESS.professional} · Idraulica a {BUSINESS.areaServed}
            </p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#E8ECEF]/75">
              Questa è una <strong>proposta dimostrativa indipendente</strong>{" "}
              realizzata in locale per mostrare un esempio di sito web
              professionale. Non costituisce il sito ufficiale né risulta già
              commissionata o approvata dal titolare.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-bold tracking-[0.14em] text-[#D87942] uppercase">
              Navigazione
            </h2>
            <nav aria-label="Footer" className="mt-4">
              <ul className="space-y-2.5 text-sm">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[#E8ECEF]/85 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/privacy-policy"
                    className="text-[#E8ECEF]/85 transition-colors hover:text-white"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/cookie-policy"
                    className="text-[#E8ECEF]/85 transition-colors hover:text-white"
                  >
                    Cookie Policy
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Contacts */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-bold tracking-[0.14em] text-[#D87942] uppercase">
              Recapiti
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#E8ECEF]/90">
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2.5 font-semibold text-white hover:underline"
                >
                  <Phone className="h-4 w-4 text-[#D87942]" aria-hidden="true" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.emailHref}
                  className="inline-flex items-center gap-2.5 break-all hover:text-white hover:underline"
                >
                  <Mail className="h-4 w-4 text-[#D87942]" aria-hidden="true" />
                  <span>{BUSINESS.email}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D87942]"
                  aria-hidden="true"
                />
                <span>
                  {BUSINESS.fullAddress} ({BUSINESS.areaServed})
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#E8ECEF]/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Anteprima dimostrativa locale · Dati fiscali e informativa legale da
            confermare con il titolare prima di qualsiasi pubblicazione.
          </p>
          <p>
            Foto illustrative di settore con licenze CC0 / CC BY.
          </p>
        </div>
      </div>
    </footer>
  );
}
