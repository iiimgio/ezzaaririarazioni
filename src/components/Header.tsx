"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { BUSINESS, SERVICE_CATEGORIES } from "@/lib/business-data";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setServicesOpen(false);
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const isServicesActive =
    pathname === "/servizi" || pathname.startsWith("/servizi/");

  return (
    <header className="sticky top-0 z-50 border-b border-[#E3E7E4] bg-[#FAFAF7]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => {
            setMenuOpen(false);
            setServicesOpen(false);
          }}
          className="flex flex-col leading-none"
        >
          <span className="text-base font-extrabold tracking-[-0.02em] text-[#183D46] sm:text-lg">
            {BUSINESS.brandMain}
          </span>
          <span className="mt-0.5 text-[10px] font-semibold tracking-[0.08em] text-[#777F7D] uppercase">
            {BUSINESS.brandSub}
          </span>
        </Link>

        {/* Desktop Navigation with Services Dropdown */}
        <nav
          aria-label="Principale"
          className="hidden items-center gap-7 md:flex"
        >
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className={`text-sm font-semibold transition-colors ${
              pathname === "/"
                ? "text-[#183D46]"
                : "text-[#202827]/75 hover:text-[#183D46]"
            }`}
          >
            Home
          </Link>

          <Link
            href="/attivita"
            aria-current={pathname === "/attivita" ? "page" : undefined}
            className={`text-sm font-semibold transition-colors ${
              pathname === "/attivita"
                ? "text-[#183D46]"
                : "text-[#202827]/75 hover:text-[#183D46]"
            }`}
          >
            L&apos;attività
          </Link>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="desktop-services-menu"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 py-2 text-sm font-semibold transition-colors ${
                isServicesActive
                  ? "text-[#183D46]"
                  : "text-[#202827]/75 hover:text-[#183D46]"
              }`}
            >
              <span>Servizi</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  servicesOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div
                id="desktop-services-menu"
                className="absolute top-full left-0 w-72 rounded-xl border border-[#E3E7E4] bg-white p-2 shadow-[0_14px_34px_rgba(24,61,70,0.1)]"
              >
                <Link
                  href="/servizi"
                  onClick={() => setServicesOpen(false)}
                  className="block rounded-lg px-3.5 py-2.5 text-sm font-bold text-[#183D46] transition-colors hover:bg-[#F0F2EF]"
                >
                  Tutti i servizi
                </Link>
                <div className="my-1.5 border-t border-[#E3E7E4]" />
                {SERVICE_CATEGORIES.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/servizi/${service.slug}`}
                    onClick={() => setServicesOpen(false)}
                    className={`flex items-baseline gap-2.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors hover:bg-[#F0F2EF] ${
                      pathname === `/servizi/${service.slug}`
                        ? "bg-[#F0F2EF] font-semibold text-[#183D46]"
                        : "text-[#202827]/85 hover:text-[#183D46]"
                    }`}
                  >
                    <span className="text-[11px] font-bold text-[#8CAEB1]">
                      {service.number}
                    </span>
                    <span>{service.title}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/lavori"
            aria-current={pathname === "/lavori" ? "page" : undefined}
            className={`text-sm font-semibold transition-colors ${
              pathname === "/lavori"
                ? "text-[#183D46]"
                : "text-[#202827]/75 hover:text-[#183D46]"
            }`}
          >
            Lavori
          </Link>

          <Link
            href="/contatti"
            aria-current={pathname === "/contatti" ? "page" : undefined}
            className={`text-sm font-semibold transition-colors ${
              pathname === "/contatti"
                ? "text-[#183D46]"
                : "text-[#202827]/75 hover:text-[#183D46]"
            }`}
          >
            Contatti
          </Link>
        </nav>

        {/* Right Phone + CTA + Mobile Trigger */}
        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href={BUSINESS.phoneHref}
            className="hidden text-sm font-semibold text-[#202827] transition-colors hover:text-[#183D46] lg:inline"
          >
            {BUSINESS.phoneDisplay}
          </a>

          <a
            href={BUSINESS.phoneHref}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#183D46] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#285965]"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Chiama</span>
          </a>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#202827] transition-colors hover:bg-[#F0F2EF] md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#E3E7E4] bg-[#FAFAF7] px-5 pt-3 pb-6 md:hidden"
        >
          <nav
            aria-label="Menu mobile"
            className="flex flex-col divide-y divide-[#E3E7E4]"
          >
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-12 items-center text-base font-semibold text-[#202827]"
            >
              Home
            </Link>

            <Link
              href="/attivita"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-12 items-center text-base font-semibold text-[#202827]"
            >
              L&apos;attività
            </Link>

            <div>
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                aria-controls="mobile-services-submenu"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className="flex min-h-12 w-full items-center justify-between text-base font-semibold text-[#202827]"
              >
                <span>Servizi</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#777F7D] transition-transform ${
                    mobileServicesOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {mobileServicesOpen && (
                <div
                  id="mobile-services-submenu"
                  className="mb-3 space-y-1 pl-3"
                >
                  <Link
                    href="/servizi"
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-10 items-center text-sm font-bold text-[#183D46]"
                  >
                    Tutti i servizi
                  </Link>
                  {SERVICE_CATEGORIES.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/servizi/${service.slug}`}
                      onClick={() => setMenuOpen(false)}
                      className="flex min-h-10 items-center gap-2 text-sm font-medium text-[#202827]/85"
                    >
                      <span className="text-xs font-bold text-[#8CAEB1]">
                        {service.number}
                      </span>
                      <span>{service.title}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/lavori"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-12 items-center text-base font-semibold text-[#202827]"
            >
              Lavori
            </Link>

            <Link
              href="/contatti"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-12 items-center text-base font-semibold text-[#202827]"
            >
              Contatti
            </Link>
          </nav>

          <div className="mt-5 pt-2">
            <a
              href={BUSINESS.phoneHref}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#183D46] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#285965]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Chiama {BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
