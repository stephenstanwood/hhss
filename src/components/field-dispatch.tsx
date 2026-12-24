"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Lightbox } from "@/components/lightbox";
import { Reveal } from "@/components/reveal";

// Dates refer to when the albums were shared. Neither identified a school.
type Shot = {
  src: string;
  caption: string;
  alt: string;
  tilt: string;
  month?: string; // The two lead prints carry a date.
};

const POLAROIDS: Shot[] = [
  {
    src: "/photos/december2026/celebration-caps-and-garlands.jpg",
    caption: "Caps, gowns & garlands",
    alt: "Children in graduation caps and bright garlands gather for a group photo in the schoolyard",
    tilt: "-rotate-2",
    month: "Nov 2026",
  },
  {
    src: "/photos/december2026/classrooms-walls.jpg",
    caption: "Two new classrooms",
    alt: "Workers beside the rising block walls of two classrooms, with scaffolding and stacks of blocks in front",
    tilt: "rotate-1",
    month: "Dec 2026",
  },
  {
    src: "/photos/december2026/celebration-red-carpet.jpg",
    caption: "The red carpet",
    alt: "Students in white shirts and red uniforms line up at the end of a red carpet",
    tilt: "rotate-2",
  },
  {
    src: "/photos/december2026/celebration-under-the-tent.jpg",
    caption: "In the shade",
    alt: "Children and adults sit together under a blue and white canopy at the celebration",
    tilt: "-rotate-1",
  },
  {
    src: "/photos/december2026/classrooms-doorways.jpg",
    caption: "Side by side",
    alt: "Two doorways and window openings in the new classroom walls, with yellow water cans outside",
    tilt: "-rotate-2",
  },
  {
    src: "/photos/december2026/classrooms-courtyard.jpg",
    caption: "Across the yard",
    alt: "Stacks of blocks and timber beside the new walls, with red-roofed school buildings across the yard",
    tilt: "rotate-2",
  },
  { src: "/photos/december2026/celebration-flags.jpg", caption: "Under the flags", alt: "Students in pink gather beneath flags", tilt: "rotate-1" },
  { src: "/photos/december2026/celebration-camera.jpg", caption: "Behind the camera", alt: "A camera faces down the red carpet", tilt: "-rotate-1" },
  { src: "/photos/december2026/celebration-microphone.jpg", caption: "At the microphone", alt: "A student in a gown holds a microphone", tilt: "rotate-2" },
  { src: "/photos/december2026/classrooms-worksite.jpg", caption: "Work in progress", alt: "A worker beside the rising classroom walls", tilt: "rotate-1" },
  { src: "/photos/december2026/classrooms-window-detail.jpg", caption: "Window openings", alt: "Blockwork around classroom windows", tilt: "-rotate-2" },
  { src: "/photos/december2026/classrooms-sand-and-gravel.jpg", caption: "Sand and gravel", alt: "Piles of building materials beside the new walls", tilt: "rotate-1" },
  { src: "/photos/june2026/gulu-tarp-wide.jpg", caption: "Schoolyard in Gulu", alt: "Students sit together on an orange tarp", tilt: "-rotate-1" },
  { src: "/photos/june2026/juba-assembly-building.jpg", caption: "Juba High", alt: "The school building behind the students at assembly", tilt: "rotate-1" },
  { src: "/photos/june2026/gulu-girls-road.jpg", caption: "On the road", alt: "Two students in red uniforms on a road in Gulu", tilt: "-rotate-1" },
  { src: "/photos/june2026/juba-rows-building.jpg", caption: "Rows of blue", alt: "Students in blue uniforms outside the school in Juba", tilt: "rotate-2" },
  { src: "/photos/june2026/gulu-girls-walking.jpg", caption: "Walking together", alt: "Students walking together in Gulu", tilt: "-rotate-1" },
  { src: "/photos/june2026/juba-assembly-wide.jpg", caption: "Morning in Juba", alt: "Students gathered in the courtyard for assembly", tilt: "rotate-1" },
];

const highlights = ["classrooms-walls", "celebration-caps-and-garlands", "gulu-tarp-wide",
  "juba-rows-building", "classrooms-doorways", "celebration-flags"]
  .map(slug => POLAROIDS.find(photo => photo.src.endsWith("/" + slug + ".jpg"))!);

const albums = ["All · 2026", "Dec · Two new classrooms", "Nov · School celebration", "Jun · Gulu & Juba"];
const folders = ["", "/classrooms-", "/celebration-", "/june2026/"];

function Assembly() {
  const player = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  return (
    <div className="mt-10 bg-ink text-paper p-4 md:p-8 border-2 border-ink shadow-[7px_7px_0_var(--orange)] grid md:grid-cols-[1fr_2fr] gap-6 items-center">
      <div>
        <h3 className="font-display text-3xl md:text-5xl uppercase leading-none">One school.<br />One morning.</h3>
        <p className="font-hand text-2xl mt-4">Morning assembly at Juba Integrated High</p>
      </div>
      <div className="relative">
        <video ref={player} controls playsInline preload="none" width={640} height={360}
          className="aspect-video w-full bg-black object-contain" aria-label="Students singing at Juba Integrated High"
          poster="/photos/june2026/juba-assembly-aerial.jpg" src="/videos/juba-assembly-june2026.mp4"
          onPlay={() => setStarted(true)} onEnded={() => setStarted(false)}>
          <track kind="captions" src="/videos/juba-assembly-june2026.vtt" label="English" srcLang="en" default />
        </video>
        {!started && <button type="button" onClick={() => {
          const video = player.current;
          if (!video) return;
          video.focus();
          void video.play().catch(() => setStarted(true));
        }} className="absolute inset-0 m-auto h-fit w-fit max-w-[90%] px-4 py-3 bg-purple text-paper border-2 border-white shadow-[4px_4px_0_var(--ink)] font-display uppercase">▶ Press play with sound · 0:35</button>}
      </div>
    </div>
  );
}

export function FieldDispatch() {
  const [active, select] = useState(0);
  const shots = active === 0 ? highlights
    : POLAROIDS.filter(shot => shot.src.includes(folders[active]));
  return (
    <section
      id="photos"
      aria-labelledby="photos-title"
      className="scroll-mt-16 md:scroll-mt-20 pt-10 md:pt-16 pb-20 md:pb-28 relative overflow-hidden"
    >
      <div className="absolute -top-16 -left-24 w-[420px] h-[420px] rounded-full bg-orange/12 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -right-24 w-[460px] h-[460px] rounded-full bg-purple/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid md:grid-cols-2 gap-6 md:gap-10 items-end mb-10 md:mb-14">
          <h2 id="photos-title" className="font-display uppercase tracking-tight text-5xl md:text-6xl lg:text-7xl leading-[0.95]">
            Field journal<br />
            <span className="scribble scribble--purple">2026</span>
          </h2>
          <p className="max-w-lg text-lg lg:text-xl text-ink-soft leading-relaxed">
            In November, our founder Gabriel shared photos of students in caps
            and gowns. In December, he showed us the walls going up for{" "}
            <strong className="text-ink">two new classrooms.</strong>
          </p>
        </div>

        <span id="open-photo" hidden>Open photo:</span>
        <div role="tablist" aria-label="School photo albums" className="grid grid-cols-2 md:flex gap-1">
          {albums.map((label, index) => (
            <button type="button" key={label} role="tab" id={"folder-"+index} aria-controls="album"
              aria-selected={active === index} tabIndex={active === index ? 0 : -1}
              className={"min-h-12 px-2 md:px-5 py-3 font-display text-sm md:text-base uppercase rounded-t-lg border-2 border-ink " +
                (active === index ? "bg-purple text-white" : "bg-paper-deep hover:bg-orange/25")}
              onClick={() => select(index)}
              onKeyDown={(e) => {
                const i = ["ArrowRight", "ArrowLeft", "Home", "End"].indexOf(e.key);
                if (i === -1) return;
                e.preventDefault();
                const next = [(active+1)%4, (active+3)%4, 0, 3][i];
                select(next);
                document.getElementById("folder-"+next)?.focus();
              }}>{label}</button>
          ))}
        </div>
        <div id="album" role="tabpanel" aria-labelledby={"folder-"+active} className="pt-9 border-t-4 border-purple">
        <Lightbox key={active} photos={shots}>
          {(open) => (
            <>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 md:gap-x-8 md:gap-y-12">
                {shots.map((p, i) => (
                  <Reveal
                    key={p.src}
                    variant="develop"
                    className={i < 2 ? "col-span-2" : ""}
                  >
                    <button
                      type="button"
                      onClick={() => open(i)}
                      aria-labelledby={`open-photo photo-label-${i}`}
                      className={`relative block w-full bg-white p-2 md:p-3 shadow-lg ${p.tilt} motion-safe:hover:rotate-0 motion-safe:hover:-translate-y-1 motion-safe:transition-transform focus-visible:outline-4 focus-visible:outline-purple`}
                    >
                      <span className="relative block aspect-[4/3] overflow-hidden bg-ink/10">
                        <Image
                          src={p.src}
                          alt={p.alt}
                          fill
                          sizes={
                            i < 2
                              ? "(max-width: 767px) 95vw, (max-width: 1280px) 46vw, 568px"
                              : "(max-width: 767px) 45vw, (max-width: 1280px) 22vw, 256px"
                          }
                          className={/camera|microphone|girls-road/.test(p.src) ? "object-contain bg-ink" : "object-cover"}
                        />
                      </span>
                      <span className="tape left-1/2 -translate-x-1/2 -top-2.5" aria-hidden="true" />
                      <span id={`photo-label-${i}`} className={`flex items-center gap-2 pt-2 leading-tight ${i < 2 ? "justify-between px-1 md:px-2" : "justify-center"}`}>
                        <span className={`font-hand ${i < 2 ? "text-2xl lg:text-3xl" : "text-xl lg:text-2xl"}`}>
                          {p.caption}
                        </span>
                        {p.month && (
                          <span className="shrink-0 font-display text-xs lg:text-sm uppercase tracking-widest text-red">
                            {p.month}
                          </span>
                        )}
                      </span>
                    </button>
                  </Reveal>
                ))}
              </div>

            </>
          )}
        </Lightbox>
        </div>
        <Assembly />
      </div>
    </section>
  );
}
