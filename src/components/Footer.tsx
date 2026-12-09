import Link from "next/link";
import { BUSINESS, NAV_LINKS } from "@/lib/business-data";

export function Footer() {
  return (
    <footer className="bg-[#202522] pb-20 text-[#FAFAF8] md:pb-12">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-xl font-medium tracking-[0.04em] text-white">
              {BUSINESS.brandMain}
            </p>
            <p className="mt-1 text-[10px] font-medium tracking-[0.08em] text-[#FAFAF8]/55 uppercase">
              {BUSINESS.brandSub}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FAFAF8]/70">
              {BUSINESS.professional} · {BUSINESS.fullAddress} (
              {BUSINESS.areaServed}).
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-medium tracking-[0.08em] text-[#FAFAF8]/50 uppercase">
              Pagine
            </p>
            <nav aria-label="Footer" className="mt-4">
              <ul className="space-y-2.5 text-sm text-[#FAFAF8]/80">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] font-medium tracking-[0.08em] text-[#FAFAF8]/50 uppercase">
              Recapiti e note
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAFAF8]/80">
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="font-medium text-white hover:underline"
                >
                  Tel. {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.emailHref}
                  className="break-all hover:text-white hover:underline"
                >
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex gap-5 pt-2 text-xs text-[#FAFAF8]/60">
                <Link
                  href="/privacy-policy"
                  className="underline-offset-4 hover:text-white hover:underline"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/cookie-policy"
                  className="underline-offset-4 hover:text-white hover:underline"
                >
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs leading-relaxed text-[#FAFAF8]/50">
          Anteprima dimostrativa indipendente per {BUSINESS.name} — non ancora
          commissionata o approvata dal titolare. Dati aziendali, servizi e
          fotografie illustrative da verificare prima di eventuale pubblicazione.
        </div>
      </div>
    </footer>
  );
}
