"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/lib/business-data";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E3E7E4] bg-[#FAFAF7]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex flex-col leading-none"
        >
          <span className="text-base font-extrabold tracking-[0.06em] text-[#183D46] sm:text-lg">
            {BUSINESS.brandMain}
          </span>
          <span className="mt-0.5 text-[9px] font-semibold tracking-[0.12em] text-[#777F7D] uppercase">
            {BUSINESS.brandSub}
          </span>
        </Link>

        <nav aria-label="Principale" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm font-semibold transition-colors ${
                  active
                    ? "text-[#183D46]"
                    : "text-[#202827]/75 hover:text-[#183D46]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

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

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#E3E7E4] bg-[#FAFAF7] px-5 pt-3 pb-6 md:hidden"
        >
          <nav
            aria-label="Menu mobile"
            className="flex flex-col divide-y divide-[#E3E7E4]"
          >
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-12 items-center text-base font-semibold transition-colors ${
                    active
                      ? "text-[#183D46]"
                      : "text-[#202827] hover:text-[#183D46]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-5 pt-2">
            <a
              href={BUSINESS.phoneHref}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#183D46] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#285965]"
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
