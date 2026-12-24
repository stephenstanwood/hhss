"use client";

import Image from "next/image";
import { useEffect, useState, useCallback, useRef } from "react";

type Photo = { src: string; caption?: string; alt?: string };

type Props = {
  photos: Photo[];
  className?: string;
  children: (open: (i: number) => void) => React.ReactNode;
};

const arrowClass =
  "absolute z-10 bottom-4 md:bottom-auto md:top-1/2 md:-translate-y-1/2 w-12 h-12 md:w-14 md:h-14 border-2 border-paper text-paper text-3xl flex items-center justify-center hover:bg-paper hover:text-ink transition-colors";

export function Lightbox({ photos, className = "", children }: Props) {
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const next = useCallback(
    () => setIndex((i) => (i === null ? null : (i + 1) % photos.length)),
    [photos.length]
  );
  const prev = useCallback(
    () =>
      setIndex((i) =>
        i === null ? null : (i - 1 + photos.length) % photos.length
      ),
    [photos.length]
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        const buttons = Array.from(dialogRef.current?.querySelectorAll("button") ?? []);
        if (!buttons.length) return;
        const at = buttons.findIndex(button => document.activeElement === button);
        e.preventDefault();
        const offset = at === -1 ? (e.shiftKey ? -1 : 0) : at + (e.shiftKey ? -1 : 1);
        buttons[(offset + buttons.length) % buttons.length].focus();
      }
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, next, prev]);

  const isOpen = index !== null;
  useEffect(() => {
    if (!isOpen) return;
    dialogRef.current?.focus();
    return () => openerRef.current?.focus();
  }, [isOpen]);

  return (
    <div className={className}>
      {children((i) => {
        openerRef.current =
          document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null;
        setIndex(i);
      })}
      {index !== null && (
        <div
          ref={dialogRef}
          tabIndex={-1}
          className="fixed inset-0 z-[100] bg-ink/92 backdrop-blur-sm flex items-center justify-center px-4 pt-16 pb-20 md:px-24 md:py-4 focus:outline-none"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous photo"
            className={`${arrowClass} left-4 md:left-8`}
          >
            ‹
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next photo"
            className={`${arrowClass} right-4 md:right-8`}
          >
            ›
          </button>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute z-10 top-4 right-4 md:top-6 md:right-6 w-11 h-11 border-2 border-paper text-paper text-lg flex items-center justify-center hover:bg-paper hover:text-ink transition-colors"
          >
            ×
          </button>

          <figure
            className="relative flex flex-col max-w-5xl w-full max-h-full"
            aria-live="polite"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full min-h-0 h-[78dvh]">
              <Image
                src={photos[index].src}
                alt={photos[index].alt ?? photos[index].caption ?? ""}
                fill
                sizes="90vw"
                className="object-contain"
                priority
              />
            </div>
            {photos[index].caption && (
              <figcaption className="text-center font-hand text-xl md:text-2xl text-paper mt-3">
                {photos[index].caption}
              </figcaption>
            )}
            <div className="text-center text-paper/60 font-display uppercase tracking-[0.2em] text-[10px] mt-1">
              {index + 1} / {photos.length}
            </div>
          </figure>
        </div>
      )}
    </div>
  );
}
