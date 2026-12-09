"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  type GalleryCategory,
  type GalleryPhoto,
} from "@/lib/business-data";

export function GalleryFilterView() {
  const [selectedCategory, setSelectedCategory] = useState<
    "Tutti" | GalleryCategory
  >("Tutti");
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visiblePhotos =
    selectedCategory === "Tutti"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((item) => item.category === selectedCategory);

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

  return (
    <>
      {/* Accessible Category Filters */}
      <div
        role="group"
        aria-label="Filtra per categoria"
        className="flex flex-wrap gap-2.5"
      >
        {(["Tutti", ...GALLERY_CATEGORIES] as const).map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-10 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                active
                  ? "bg-[#183D46] text-white"
                  : "border border-[#E3E7E4] bg-white text-[#202827]/80 hover:border-[#183D46] hover:text-[#183D46]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Editorial Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visiblePhotos.map((photo) => (
          <figure
            key={photo.id}
            className="group overflow-hidden rounded-xl border border-[#E3E7E4] bg-white"
          >
            <button
              type="button"
              onClick={() => setActivePhoto(photo)}
              aria-label={`Ingrandisci: ${photo.title}`}
              className="relative block aspect-[4/3] w-full overflow-hidden bg-[#F0F2EF]"
            >
              <Image
                src={photo.imageSrc}
                alt={photo.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span
                aria-hidden="true"
                className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#202827]/70 text-white transition-colors group-hover:bg-[#183D46]"
              >
                <Maximize2 className="h-4 w-4" />
              </span>
            </button>
            <figcaption className="p-5">
              <p className="text-[11px] font-semibold tracking-[0.06em] text-[#285965] uppercase">
                {photo.category} · {photo.sourceLabel}
              </p>
              <h2 className="mt-1.5 text-lg font-bold text-[#202827]">
                {photo.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#777F7D]">
                {photo.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Native Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="lavori-lightbox-title"
        onClose={() => setActivePhoto(null)}
        className="m-auto w-[min(94vw,1060px)] rounded-xl bg-[#202827] p-0 text-white shadow-2xl"
      >
        {activePhoto && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div>
                <h3
                  id="lavori-lightbox-title"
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
    </>
  );
}
