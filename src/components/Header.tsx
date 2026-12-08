"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/lib/business-data";

export function Header() {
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
    <header className="sticky top-0 z-50 border-b border-[#E8ECEB] bg-[#F7F7F4]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        {/* Clean Typographic Logo */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex min-w-0 flex-col leading-none"
        >
          <span className="truncate font-[family-name:var(--font-jakarta)] text-base font-bold tracking-tight text-[#202729] sm:text-lg">
            {BUSINESS.name}
          </span>
          <span className="mt-1 text-[11px] font-medium tracking-[0.08em] text-[#202729]/60 uppercase">
            Idraulica · {BUSINESS.city}
          </span>
        </Link>

        {/* Minimal Desktop Navigation */}
        <nav aria-label="Principale" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#202729]/80 transition-colors hover:text-[#173C43]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Direct Phone + Primary Call CTA */}
        <div className="flex items-center gap-3 sm:gap-5">
          <a
            href={BUSINESS.phoneHref}
            className="hidden text-sm font-semibold tracking-tight text-[#202729] transition-colors hover:text-[#173C43] lg:inline"
          >
            {BUSINESS.phoneDisplay}
          </a>

          <a
            href={BUSINESS.phoneHref}
            className="inline-flex min-h-10 items-center gap-2 bg-[#173C43] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#102D33]"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Chiama ora</span>
          </a>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center text-[#202729] transition-colors hover:bg-[#E8ECEB] md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#E8ECEB] bg-[#F7F7F4] px-4 pt-3 pb-6 md:hidden"
        >
          <nav aria-label="Menu mobile" className="flex flex-col divide-y divide-[#E8ECEB]">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-12 items-center text-base font-medium text-[#202729] transition-colors hover:text-[#173C43]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-5 pt-2">
            <a
              href={BUSINESS.phoneHref}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-12 w-full items-center justify-center gap-2 bg-[#173C43] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#102D33]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Chiama {BUSINESS.phoneDisplay}</span>
            </a>
            <p className="mt-3 text-center text-xs text-[#202729]/65">
              {BUSINESS.fullAddress} · {BUSINESS.areaServed}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
