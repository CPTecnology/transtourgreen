
"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { useLocale } from "@/components/anguageProvider";

interface Props {
  images: string[];
}

export default function GalleryGrid({ images }: Props) {
  const locale = useLocale();
  const content =
    locale === "pt"
      ? {
          open: "Abrir fotografia",
          alt: "Cabo Verde - Fotografia",
          dialog: "Visualização da fotografia",
          close: "Fechar",
          previous: "Anterior",
          next: "Seguinte",
          discover: "Descobrir Cabo Verde",
        }
      : {
          open: "Open photo",
          alt: "Cape Verde - Photo",
          dialog: "Photo viewer",
          close: "Close",
          previous: "Previous",
          next: "Next",
          discover: "Discover Cape Verde",
        };
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);

  const previous = useCallback(() => {
    setActive((current) =>
      current === null
        ? null
        : (current - 1 + images.length) % images.length
    );
  }, [images.length]);

  const next = useCallback(() => {
    setActive((current) =>
      current === null
        ? null
        : (current + 1) % images.length
    );
  }, [images.length]);

  useEffect(() => {
    if (active === null) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") previous();
      if (event.key === "ArrowRight") next();
    };

    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [active, close, previous, next]);

  return (
    <>
      {/* GRID */}
      <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
        {images.map((src, index) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`${content.open} ${index + 1}`}
            className="group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-[20px] bg-white text-left"
          >
            <Image
              src={src}
              alt={`${content.alt} ${index + 1}`}
              width={700}
              height={500}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              quality={65}
              loading="lazy"
              className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/60 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="text-sm font-semibold text-white">
                {content.discover}
              </span>
              <Camera className="text-white" size={20} />
            </div>
          </button>
        ))}
      </div>

      {/* SINGLE LIGHTBOX */}
      {active !== null && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#020805]/95 p-4 backdrop-blur-xl sm:p-8"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={content.dialog}
        >
          {/* CLOSE */}
          <button
            onClick={close}
            aria-label={content.close}
            className="absolute right-5 top-5 z-30 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
          >
            <X size={23} />
          </button>

          {/* COUNTER */}
          <div className="absolute left-6 top-7 z-30 text-sm text-white/70">
            <strong className="text-white">
              {String(active + 1).padStart(2, "0")}
            </strong>
            {" / "}
            {String(images.length).padStart(2, "0")}
          </div>

          {/* PREVIOUS */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              previous();
            }}
            aria-label={content.previous}
            className="absolute left-3 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#00965E] sm:left-8 sm:h-14 sm:w-14"
          >
            <ChevronLeft size={26} />
          </button>

          {/* IMAGE */}
          <div
            key={active}
            onClick={(e) => e.stopPropagation()}
            className="relative h-[75vh] w-full max-w-6xl animate-in fade-in zoom-in-95 duration-300"
          >
            <Image
              src={images[active]}
              alt={`${content.alt} ${active + 1}`}
              fill
              sizes="100vw"
              quality={80}
              priority
              className="object-contain"
            />
          </div>

          {/* NEXT */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label={content.next}
            className="absolute right-3 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#00965E] sm:right-8 sm:h-14 sm:w-14"
          >
            <ChevronRight size={26} />
          </button>

          <p className="absolute bottom-6 text-[10px] font-bold uppercase tracking-[0.3em] text-white/50">
            Trans Tour Green Monte · Cabo Verde
          </p>
        </div>
      )}
    </>
  );
}
