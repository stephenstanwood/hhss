"use client";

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
];

const AERIAL = {
  src: "/photos/june2026/juba-assembly-aerial.jpg",
  caption: "Morning assembly at Juba Integrated High · June 2026",
  alt: "Aerial view of the entire Juba Integrated High student body gathered for morning assembly",
};

// Lightbox set: the six polaroids, then the aerial as the last frame.
const ALL = [...POLAROIDS, AERIAL];

export function FieldDispatch() {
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
            The latest<br />
            from <span className="scribble scribble--purple">Gabriel.</span>
          </h2>
          <p className="max-w-lg text-lg lg:text-xl text-ink-soft leading-relaxed">
            In November, our founder Gabriel shared photos of students in caps
            and gowns. In December, he showed us the walls going up for{" "}
            <strong className="text-ink">two new classrooms.</strong>
          </p>
        </div>

        <span id="open-photo" hidden>Open photo:</span>
        <Lightbox photos={ALL}>
          {(open) => (
            <>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 md:gap-x-8 md:gap-y-12">
                {POLAROIDS.map((p, i) => (
                  <Reveal
                    key={p.src}
                    variant="develop"
                    className={p.month ? "col-span-2" : ""}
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
                            p.month
                              ? "(max-width: 767px) 95vw, (max-width: 1280px) 46vw, 568px"
                              : "(max-width: 767px) 45vw, (max-width: 1280px) 22vw, 256px"
                          }
                          className="object-cover"
                        />
                      </span>
                      <span className="tape left-1/2 -translate-x-1/2 -top-2.5" aria-hidden="true" />
                      <span id={`photo-label-${i}`} className={`flex items-center gap-2 pt-2 leading-tight ${p.month ? "justify-between px-1 md:px-2" : "justify-center"}`}>
                        <span className={`font-hand ${p.month ? "text-2xl lg:text-3xl" : "text-xl lg:text-2xl"}`}>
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

              {/* Wide anchor — the whole school in one frame */}
              <Reveal variant="develop" delay={120} className="mt-12 md:mt-16">
                <button
                  type="button"
                  onClick={() => open(POLAROIDS.length)}
                  aria-labelledby="open-photo aerial-photo-label"
                  className="group relative block w-full aspect-[16/10] md:aspect-[2/1] border-2 border-ink overflow-hidden shadow-[8px_8px_0_var(--ink)] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple"
                >
                  <Image
                    src={AERIAL.src}
                    alt={AERIAL.alt}
                    fill
                    sizes="(max-width: 1280px) 100vw, 1216px"
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  <span className="absolute inset-0 bg-linear-to-t from-black/90 via-black/60 to-transparent md:via-black/25" />
                  <span id="aerial-photo-label" className="absolute left-5 right-5 bottom-5 md:left-8 md:bottom-8 flex flex-wrap items-end justify-between gap-4">
                    <span className="block max-w-2xl text-left">
                      <span className="block font-display uppercase tracking-tight text-paper text-3xl md:text-5xl leading-[0.95]">
                        One school.<br />One morning.
                      </span>
                      <span className="block font-hand text-xl md:text-2xl text-paper mt-2">
                        {AERIAL.caption}
                      </span>
                    </span>
                    <span
                      className="hidden sm:flex shrink-0 items-center justify-center bg-red text-paper border-2 border-ink w-28 h-28 md:w-32 md:h-32 rounded-full font-display uppercase tracking-tight text-center leading-tight text-xs md:text-sm shadow-[4px_4px_0_var(--ink)]"
                      style={{ transform: "rotate(7deg)" }}
                    >
                      Six<br />schools<br />like this
                    </span>
                  </span>
                </button>
              </Reveal>
            </>
          )}
        </Lightbox>

        <p className="font-hand text-2xl md:text-3xl text-ink mt-10 text-center">
          This is what your donations look like on the ground. ✦
        </p>
      </div>
    </section>
  );
}
