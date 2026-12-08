"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/lib/business-data";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  const overHero = isHome && !scrolled && !menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        overHero
          ? "border-b border-white/12 bg-[#202725]/25 backdrop-blur-xs"
          : "border-b border-[#D9DEDA] bg-[#F7F7F3]/95 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
        {/* Custom Typographic Brand Mark */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex flex-col leading-none"
        >
          <span
            className={`font-[family-name:var(--font-fraunces)] text-xl font-medium tracking-[0.12em] transition-colors sm:text-[22px] ${
              overHero ? "text-white" : "text-[#202725]"
            }`}
          >
            {BUSINESS.brandMain}
          </span>
          <span
            className={`mt-1 text-[9px] font-medium tracking-[0.22em] uppercase transition-colors sm:text-[10px] ${
              overHero ? "text-white/75" : "text-[#69716D]"
            }`}
          >
            {BUSINESS.brandSub}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Principale" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm font-medium transition-colors ${
                  overHero
                    ? active
                      ? "text-white underline decoration-white/60 underline-offset-8"
                      : "text-white/80 hover:text-white"
                    : active
                      ? "text-[#244A48] underline decoration-[#244A48] underline-offset-8"
                      : "text-[#202725]/75 hover:text-[#244A48]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Phone Number + Call CTA */}
        <div className="flex items-center gap-3 sm:gap-5">
          <a
            href={BUSINESS.phoneHref}
            className={`hidden text-sm font-medium tracking-tight transition-colors lg:inline ${
              overHero
                ? "text-white/90 hover:text-white"
                : "text-[#202725] hover:text-[#244A48]"
            }`}
          >
            {BUSINESS.phoneDisplay}
          </a>

          <a
            href={BUSINESS.phoneHref}
            className={`inline-flex min-h-10 items-center gap-2 px-4 py-2 text-sm font-medium transition-colors ${
              overHero
                ? "bg-white text-[#202725] hover:bg-[#F7F7F3]"
                : "bg-[#244A48] text-white hover:bg-[#1B3937]"
            }`}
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
            className={`inline-flex h-10 w-10 items-center justify-center transition-colors md:hidden ${
              overHero
                ? "text-white hover:bg-white/10"
                : "text-[#202725] hover:bg-[#D9DEDA]/50"
            }`}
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
          className="border-t border-[#D9DEDA] bg-[#F7F7F3] px-4 pt-3 pb-6 md:hidden"
        >
          <nav
            aria-label="Menu mobile"
            className="flex flex-col divide-y divide-[#D9DEDA]"
          >
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-12 items-center text-base font-medium transition-colors ${
                    active
                      ? "text-[#244A48]"
                      : "text-[#202725] hover:text-[#244A48]"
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
              className="flex min-h-12 w-full items-center justify-center gap-2 bg-[#244A48] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1B3937]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Chiama {BUSINESS.phoneDisplay}</span>
            </a>
            <p className="mt-3 text-center text-xs text-[#69716D]">
              {BUSINESS.fullAddress} · {BUSINESS.areaServed}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
