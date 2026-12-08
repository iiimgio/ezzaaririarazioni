import Image from "next/image";
import { Reveal } from "@/components/Reveal";

export function ImmersiveBand() {
  return (
    <section
      aria-label="Dettaglio installazioni"
      className="relative flex min-h-[54svh] w-full items-center overflow-hidden bg-[#202725] lg:min-h-[60svh] lg:max-h-[640px]"
    >
      <Image
        src="/images/faucet-editorial.jpg"
        alt="Dettaglio ravvicinato di rubinetteria cromata con flusso d'acqua regolare (immagine illustrativa)"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#202725]/58"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-xl">
            <h2 className="text-3xl font-medium text-white sm:text-5xl lg:leading-[1.08]">
              Ogni dettaglio conta.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#F7F7F3]/90 sm:text-lg">
              Installazioni, riparazioni e interventi per gli ambienti della
              casa.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
