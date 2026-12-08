import Image from "next/image";
import { ImagePlus, Info } from "lucide-react";
import { BUSINESS, GALLERY_ITEMS } from "@/lib/business-data";
import { Reveal } from "@/components/Reveal";

export function GallerySection() {
  return (
    <section id="galleria" className="bg-[#F7F7F4] py-18 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.14em] text-[#D87942] uppercase">
                Galleria lavori
              </p>
              <h2 className="mt-3 text-3xl font-extrabold text-[#14283A] sm:text-4xl">
                Aree di lavoro e spazio pronto per le foto reali.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#252D33]/80">
                Una galleria chiara aiuta i clienti a capire subito la cura delle
                installazioni. Le fotografie qui sotto sono immagini
                illustrative del settore, pronte per essere sostituite con gli
                scatti autentici di {BUSINESS.name}.
              </p>
            </div>

            <div className="inline-flex items-start gap-2.5 rounded-xl border border-[#31536B]/20 bg-white px-4 py-3 text-xs text-[#31536B] lg:max-w-sm">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-[#D87942]"
                aria-hidden="true"
              />
              <span>
                <strong>Nota trasparenza:</strong> le foto mostrate in questa
                demo sono immagini illustrative con licenza commerciale e non
                rappresentano lavori già eseguiti dal titolare.
              </span>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <figure className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E8ECEF] bg-white shadow-2xs transition-all hover:border-[#31536B]/35 hover:shadow-md">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8ECEF]">
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#14283A]/85 px-3 py-1 text-[11px] font-semibold text-[#F7F7F4] backdrop-blur-xs">
                    {item.category}
                  </span>
                </div>
                <figcaption className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-lg font-bold text-[#14283A]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#252D33]/80">
                      {item.caption}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-[#E8ECEF] pt-3 text-[11px] font-medium text-[#31536B]">
                    {item.licenseNote}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}

          {/* 6th tile explicitly prepared for authentic client photos */}
          <Reveal delay={0.25}>
            <div className="flex h-full min-h-72 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#31536B]/35 bg-white/70 p-7 text-center">
              <span className="flex h-13 w-13 items-center justify-center rounded-xl bg-[#E8ECEF] text-[#14283A]">
                <ImagePlus className="h-6 w-6 text-[#D87942]" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#14283A]">
                I tuoi lavori reali qui
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#252D33]/75">
                In versione definitiva questa sezione ospiterà esclusivamente
                fotografie reali prima/dopo di {BUSINESS.name}, scattate sul
                campo con autorizzazione del titolare.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
