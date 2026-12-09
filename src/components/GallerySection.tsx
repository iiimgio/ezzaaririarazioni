"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Maximize2, X } from "lucide-react";
import { GALLERY_PHOTOS, type GalleryPhoto } from "@/lib/business-data";
import { Reveal } from "@/components/Reveal";

export function GallerySection() {
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activePhoto) {
      if (!dialog.open) dialog.showModal();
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
      if (!inside) dialog.close();
    };

    dialog.addEventListener("click", handleClick);
    return () => dialog.removeEventListener("click", handleClick);
  }, []);

  const [mainPhoto, secondaryTop, secondaryBottom] = GALLERY_PHOTOS;

  return (
    <section id="galleria" className="bg-[#FAFAF7] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-4 pb-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-[#8CAEB1]" />
                <p className="text-xs font-semibold tracking-[0.08em] text-[#285965] uppercase">
                  Galleria illustrativa
                </p>
              </div>
              <h2 className="mt-3 text-3xl font-bold text-[#202827] sm:text-4xl">
                Ambienti bagno, sanitari e impianti.
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pl-6">
              <p className="text-sm leading-relaxed text-[#777F7D]">
                Immagini illustrative di settore dedicate agli ambiti trattati
                (non rappresentano interventi eseguiti dall&apos;attività).
              </p>
              <Link
                href="/lavori"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#183D46] underline decoration-[#8CAEB1] underline-offset-4 hover:decoration-[#183D46]"
              >
                <span>Esplora la galleria completa</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          <GalleryTile
            photo={mainPhoto}
            onOpen={setActivePhoto}
            className="aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:min-h-[520px]"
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
      </div>

      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="lightbox-title"
        onClose={() => setActivePhoto(null)}
        className="m-auto w-[min(94vw,1060px)] rounded-xl bg-[#202827] p-0 text-white shadow-2xl"
      >
        {activePhoto && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div>
                <h3
                  id="lightbox-title"
                  className="text-base font-bold text-white"
                >
                  {activePhoto.title}
                </h3>
                <p className="text-xs text-[#FAFAF7]/65">
                  {activePhoto.category} · {activePhoto.sourceLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Chiudi immagine"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/10 hover:text-white"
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

            <div className="px-5 py-4 text-sm text-[#FAFAF7]/85">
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
    <figure
      className={`group relative overflow-hidden rounded-xl bg-[#F0F2EF] ${className}`}
    >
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
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#202827]/70 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100"
        />
        <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
          <div>
            <p className="text-sm font-bold text-white sm:text-base">
              {photo.title}
            </p>
            <p className="mt-0.5 text-[11px] text-[#FAFAF7]/80">
              {photo.category} · {photo.sourceLabel}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white transition-colors group-hover:bg-[#183D46]"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        </figcaption>
      </button>
    </figure>
  );
}
