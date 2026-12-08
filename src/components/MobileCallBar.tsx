import Link from "next/link";
import { MessageSquare, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business-data";

export function MobileCallBar() {
  return (
    <div
      aria-label="Azioni rapide di contatto"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E8ECEF] bg-[#F7F7F4]/95 px-3 py-2.5 shadow-[0_-6px_20px_rgba(20,40,58,0.12)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto flex max-w-lg items-center gap-2.5">
        <a
          href={BUSINESS.phoneHref}
          className="flex min-h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#D87942] px-3.5 py-2.5 text-[13px] font-bold text-white shadow-xs active:bg-[#C26530]"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Chiama · {BUSINESS.phoneDisplay}</span>
        </a>

        <Link
          href="/#contatti"
          className="flex min-h-12 items-center justify-center gap-1.5 rounded-xl border border-[#14283A]/20 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#14283A] active:bg-[#E8ECEF]"
        >
          <MessageSquare className="h-4 w-4 text-[#31536B]" aria-hidden="true" />
          <span>Contatti</span>
        </Link>
      </div>
    </div>
  );
}
