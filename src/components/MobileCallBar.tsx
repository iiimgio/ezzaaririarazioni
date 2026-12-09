import { Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business-data";

export function MobileCallBar() {
  return (
    <div
      aria-label="Chiamata rapida"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E2E6E2] bg-[#FAFAF8] px-4 py-2.5 md:hidden"
    >
      <a
        href={BUSINESS.phoneHref}
        className="flex min-h-12 w-full items-center justify-center gap-2 bg-[#285B63] px-4 py-2.5 text-sm font-semibold text-white active:bg-[#1F484F]"
      >
        <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Chiama ora · {BUSINESS.phoneDisplay}</span>
      </a>
    </div>
  );
}
