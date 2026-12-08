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
    <header className="sticky top-0 z-50 border-b border-[#E8ECEF] bg-[#F7F7F4]/95 backdrop-blur-md">
      {/* Transparent independent demo notice */}
      <div className="bg-[#14283A] text-[#E8ECEF]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <p className="truncate">
            <span className="font-semibold text-[#D87942]">Demo dimostrativa indipendente</span>
            <span className="hidden sm:inline">
              {" "}
              — Proposta di sito web realizzata a scopo illustrativo per {BUSINESS.name} ({BUSINESS.city})
            </span>
          </p>
          <span className="shrink-0 text-[11px] text-[#E8ECEF]/80">
            Solo anteprima locale
          </span>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto flex min-h-18 max-w-6xl items-center justify-between gap-2.5 px-4 py-2 sm:gap-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2.5 rounded-md py-1 sm:gap-3"
          onClick={() => setMenuOpen(false)}
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#14283A] text-[#F7F7F4] shadow-xs transition-colors group-hover:bg-[#31536B] sm:h-10 sm:w-10"
          >
            <svg
              viewBox="0 0 28 28"
              className="h-5 w-5 sm:h-6 sm:w-6"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M7 8.5H16.5C18.9853 8.5 21 10.5147 21 13V19.5"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M7 14H13.5C14.8807 14 16 15.1193 16 16.5V19.5"
                stroke="#D87942"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle cx="7" cy="19.5" r="2.2" fill="#D87942" />
            </svg>
          </span>
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-[family-name:var(--font-jakarta)] text-[15px] font-extrabold tracking-tight text-[#14283A] sm:text-lg">
              {BUSINESS.name}
            </span>
            <span className="mt-1 truncate text-[10px] font-medium tracking-wide text-[#31536B] uppercase sm:text-[11px]">
              Idraulica · {BUSINESS.city}
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Principale" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3.5 py-2 text-sm font-medium text-[#252D33] transition-colors hover:bg-[#E8ECEF]/80 hover:text-[#14283A]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Phone CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#D87942] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#C26530] active:translate-y-px"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Chiama ora</span>
            <span className="hidden lg:inline font-mono text-xs tracking-tight text-white/95">
              · {BUSINESS.phoneDisplay}
            </span>
            <span className="sm:hidden">Chiama</span>
          </a>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E8ECEF] bg-white text-[#14283A] transition-colors hover:bg-[#E8ECEF]/70 md:hidden"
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
          className="border-t border-[#E8ECEF] bg-[#F7F7F4] px-4 pt-3 pb-5 shadow-md md:hidden"
        >
          <nav aria-label="Menu mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-12 items-center rounded-lg px-3.5 text-base font-semibold text-[#14283A] transition-colors hover:bg-[#E8ECEF]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 border-t border-[#E8ECEF] pt-4">
            <a
              href={BUSINESS.phoneHref}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-12 w-full items-center justify-center gap-2.5 rounded-lg bg-[#14283A] px-4 py-3 text-base font-semibold text-white transition-colors hover:bg-[#31536B]"
            >
              <Phone className="h-4 w-4 text-[#D87942]" aria-hidden="true" />
              <span>Chiama {BUSINESS.phoneDisplay}</span>
            </a>
            <p className="mt-2.5 text-center text-xs text-[#31536B]">
              {BUSINESS.fullAddress} · {BUSINESS.areaServed}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
