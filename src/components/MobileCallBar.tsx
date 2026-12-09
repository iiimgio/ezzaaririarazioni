import { Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business-data";

export function MobileCallBar() {
  return (
    <div
      aria-label="Chiamata rapida"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E3E7E4] bg-[#FAFAF7] px-4 py-2.5 md:hidden"
    >
      <a
        href={BUSINESS.phoneHref}
        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#183D46] px-4 py-2.5 text-sm font-bold text-white active:bg-[#285965]"
      >
        <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Chiama ora · {BUSINESS.phoneDisplay}</span>
      </a>
    </div>
  );
}
