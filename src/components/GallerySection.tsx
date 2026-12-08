"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/lib/business-data";
import { Reveal } from "@/components/Reveal";

export function GallerySection() {
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activePhoto) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activePhoto]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const handleClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        dialog.close();
      }
    };

    dialog.addEventListener("click", handleClick);
    return () => dialog.removeEventListener("click", handleClick);
  }, []);

  const [first, second, third, fourth, fifth] = GALLERY_ITEMS;

  return (
    <section
      id="galleria"
      className="border-t border-[#E8ECEB] bg-[#F7F7F4] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.16em] text-[#173C43] uppercase">
                Galleria
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-[#202729] sm:text-4xl">
                Ambiti di lavoro e installazioni.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#202729]/70 lg:col-span-5 lg:pl-6">
              Dalla sostituzione di sanitari e box doccia fino agli impianti
              idraulici, boiler e rifacimento completo del bagno.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="w-full px-3 sm:px-4">
        <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-12">
          <GalleryFigure
            item={first}
            onOpen={setActivePhoto}
            className="aspect-[16/10] lg:col-span-7 lg:aspect-[16/10]"
            sizes="(max-width: 1024px) 100vw, 58vw"
          />
          <GalleryFigure
            item={second}
            onOpen={setActivePhoto}
            className="aspect-[4/3] lg:col-span-5 lg:aspect-auto lg:min-h-[380px]"
            sizes="(max-width: 1024px) 100vw, 42vw"
          />

          <GalleryFigure
            item={third}
            onOpen={setActivePhoto}
            className="aspect-[4/3] lg:col-span-4"
            sizes="(max-width: 1024px) 100vw, 33vw"
          />
          <GalleryFigure
            item={fourth}
            onOpen={setActivePhoto}
            className="aspect-[4/3] lg:col-span-4"
            sizes="(max-width: 1024px) 100vw, 33vw"
          />
          <GalleryFigure
            item={fifth}
            onOpen={setActivePhoto}
            className="aspect-[4/3] lg:col-span-4"
            sizes="(max-width: 1024px) 100vw, 33vw"
          />
        </div>
      </div>

      <p className="mx-auto mt-6 max-w-6xl px-4 text-xs text-[#202729]/55 sm:px-6 lg:px-8">
        Seleziona una fotografia per visualizzarla a schermo intero.
      </p>

      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="lightbox-title"
        onClose={() => setActivePhoto(null)}
        className="m-auto w-[min(94vw,1080px)] bg-[#202729] p-0 text-white shadow-2xl"
      >
        {activePhoto && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <h3
                id="lightbox-title"
                className="text-base font-semibold text-white"
              >
                {activePhoto.title}
              </h3>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Chiudi immagine"
                className="inline-flex h-10 w-10 items-center justify-center text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={activePhoto.imageSrc}
                alt={activePhoto.imageAlt}
                fill
                sizes="94vw"
                className="object-contain"
              />
            </div>

            <div className="px-5 py-4 text-sm text-[#F7F7F4]/85">
              {activePhoto.caption}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

function GalleryFigure({
  item,
  onOpen,
  className,
  sizes,
}: {
  item: GalleryItem;
  onOpen: (item: GalleryItem) => void;
  className: string;
  sizes: string;
}) {
  return (
    <figure className={`group relative overflow-hidden bg-[#E8ECEB] ${className}`}>
      <button
        type="button"
        onClick={() => onOpen(item)}
        aria-label={`Apri immagine: ${item.title}`}
        className="relative block h-full w-full text-left"
      >
        <Image
          src={item.imageSrc}
          alt={item.imageAlt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#202729]/70 via-[#202729]/10 to-transparent opacity-85 transition-opacity group-hover:opacity-100"
        />
        <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
          <p className="font-[family-name:var(--font-jakarta)] text-base font-semibold text-white sm:text-lg">
            {item.title}
          </p>
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center bg-white/15 text-white backdrop-blur-xs transition-colors group-hover:bg-[#173C43]"
          >
            <Maximize2 className="h-4 w-4" />
          </span>
        </figcaption>
      </button>
    </figure>
  );
}
