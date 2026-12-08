import { Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business-data";

export function MobileCallBar() {
  return (
    <div
      aria-label="Chiamata rapida"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E8ECEB] bg-[#F7F7F4]/95 px-4 py-2.5 backdrop-blur-md md:hidden"
    >
      <a
        href={BUSINESS.phoneHref}
        className="flex min-h-12 w-full items-center justify-center gap-2 bg-[#173C43] px-4 py-2.5 text-sm font-medium text-white active:bg-[#102D33]"
      >
        <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Chiama ora · {BUSINESS.phoneDisplay}</span>
      </a>
    </div>
  );
}
