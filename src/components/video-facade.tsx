"use client";

import Image from "next/image";
import { useState } from "react";

export function VideoFacade({ embed, title, poster, duration }: {
  embed: string; title: string; poster: string; duration: string;
}) {
  const [playing, play] = useState(false);
  return (
    <div className="relative aspect-video border-2 border-paper bg-black shadow-[5px_5px_0_var(--orange)]">
      {playing ? (
        <iframe className="size-full" title={title} allow="autoplay; encrypted-media; picture-in-picture"
          src={embed + "&autoplay=1"} allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      ) : (
        <button type="button" aria-label={"Play " + title + " " + duration} onClick={() => play(true)}
          className="group relative grid size-full place-items-center focus-visible:outline-4 focus-visible:outline-orange">
          <Image src={poster} alt="" sizes="(max-width:767px) 95vw, 552px" fill className="object-cover object-[center_36%] opacity-90" />
          <span aria-hidden className="relative rounded-full border-2 border-paper text-paper bg-purple pl-1 grid place-items-center size-16 text-3xl shadow-[3px_3px_0_var(--ink)] motion-safe:group-hover:scale-110 transition-transform">▶</span>
          <span className="absolute bottom-2 right-2 px-2 py-1 font-display text-paper bg-ink tracking-wider">{duration}</span>
        </button>
      )}
    </div>
  );
}
