import Link from "next/link";
import { BUSINESS, SERVICE_CATEGORIES } from "@/lib/business-data";

export function Footer() {
  return (
    <footer className="bg-[#202827] pb-20 text-[#FAFAF7] md:pb-12">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Address */}
          <div className="md:col-span-4">
            <p className="text-lg font-extrabold tracking-[-0.02em] text-white">
              {BUSINESS.name}
            </p>
            <p className="mt-1 text-xs font-semibold tracking-[0.08em] text-[#8CAEB1] uppercase">
              {BUSINESS.brandSub}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#FAFAF7]/75">
              Referente: <strong className="font-semibold text-white">{BUSINESS.professional}</strong>
              <br />
              {BUSINESS.fullAddress}
              <br />
              Area operativa: {BUSINESS.areaServed}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#8CAEB1] uppercase">
              Navigazione
            </p>
            <nav aria-label="Footer" className="mt-4">
              <ul className="space-y-2.5 text-sm text-[#FAFAF7]/80">
                <li>
                  <Link href="/" className="transition-colors hover:text-white">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/attivita"
                    className="transition-colors hover:text-white"
                  >
                    L&apos;attività
                  </Link>
                </li>
                <li>
                  <Link
                    href="/servizi"
                    className="transition-colors hover:text-white"
                  >
                    Servizi
                  </Link>
                </li>
                <li>
                  <Link
                    href="/lavori"
                    className="transition-colors hover:text-white"
                  >
                    Lavori
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contatti"
                    className="transition-colors hover:text-white"
                  >
                    Contatti
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Main Services */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#8CAEB1] uppercase">
              Servizi principali
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAFAF7]/80">
              {SERVICE_CATEGORIES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/servizi/${service.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts & Legal */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#8CAEB1] uppercase">
              Recapiti
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAFAF7]/80">
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="font-bold text-white hover:underline"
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
              <li className="pt-3">
                <a
                  href={BUSINESS.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#8CAEB1] underline-offset-4 hover:text-white hover:underline"
                >
                  Apri indicazioni su Google Maps
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-[#FAFAF7]/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name} · {BUSINESS.fullAddress}
          </p>
          <div className="flex gap-6">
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
          </div>
        </div>
      </div>
    </footer>
  );
}
