"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import { GALLERY_PHOTOS, type GalleryPhoto } from "@/lib/business-data";
import { Reveal } from "@/components/Reveal";

export function GallerySection() {
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);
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

  const [mainPhoto, secondaryTop, secondaryBottom] = GALLERY_PHOTOS;

  return (
    <section id="galleria" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-4 pb-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-medium tracking-[0.08em] text-[#285B63] uppercase">
                Galleria selettiva
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[#202522] sm:text-4xl">
                Ambienti e dettagli.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#707772] lg:col-span-5 lg:pl-6">
              Selezione di immagini illustrative di settore, pronta per essere
              sostituita con le fotografie reali dei lavori di Ezzaari
              Riparazioni.
            </p>
          </div>
        </Reveal>

        {/* Contained Editorial Asymmetric Grid (NOT edge-to-edge full-width) */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          <GalleryTile
            photo={mainPhoto}
            onOpen={setActivePhoto}
            className="aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:min-h-[540px]"
            sizes="(max-width: 1024px) 100vw, 56vw"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:col-span-5 lg:grid-cols-1">
            <GalleryTile
              photo={secondaryTop}
              onOpen={setActivePhoto}
              className="aspect-[4/3] lg:aspect-[16/11]"
              sizes="(max-width: 1024px) 100vw, 38vw"
            />
            <GalleryTile
              photo={secondaryBottom}
              onOpen={setActivePhoto}
              className="aspect-[4/3] lg:aspect-[16/10]"
              sizes="(max-width: 1024px) 100vw, 38vw"
            />
          </div>
        </div>

        <p className="mt-5 text-xs text-[#707772]">
          Seleziona un&apos;immagine per ingrandirla. Fotografie di repertorio
          con licenza aperta (CC0 / CC BY), non attribuite al titolare.
        </p>
      </div>

      {/* Accessible Native Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="lightbox-title"
        onClose={() => setActivePhoto(null)}
        className="m-auto w-[min(94vw,1060px)] bg-[#202522] p-0 text-white shadow-2xl"
      >
        {activePhoto && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div>
                <h3
                  id="lightbox-title"
                  className="text-base font-semibold text-white"
                >
                  {activePhoto.title}
                </h3>
                <p className="text-xs text-[#FAFAF8]/65">
                  {activePhoto.license}
                </p>
              </div>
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

            <div className="px-5 py-4 text-sm text-[#FAFAF8]/85">
              {activePhoto.caption}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

function GalleryTile({
  photo,
  onOpen,
  className,
  sizes,
}: {
  photo: GalleryPhoto;
  onOpen: (photo: GalleryPhoto) => void;
  className: string;
  sizes: string;
}) {
  return (
    <figure className={`group relative overflow-hidden bg-[#E2E6E2] ${className}`}>
      <button
        type="button"
        onClick={() => onOpen(photo)}
        aria-label={`Ingrandisci: ${photo.title}`}
        className="relative block h-full w-full text-left"
      >
        <Image
          src={photo.imageSrc}
          alt={photo.imageAlt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#202522]/65 via-transparent to-transparent opacity-75 transition-opacity group-hover:opacity-100"
        />
        <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
          <div>
            <p className="text-sm font-medium text-white sm:text-base">
              {photo.title}
            </p>
            <p className="mt-0.5 text-[11px] text-[#FAFAF8]/75">
              {photo.license}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center bg-white/15 text-white transition-colors group-hover:bg-[#285B63]"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        </figcaption>
      </button>
    </figure>
  );
}
