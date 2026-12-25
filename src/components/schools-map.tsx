"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// City-level schematic. Offset paired markers distinguish schools in the same city.
const schools = [
  { name: "Juba Integrated Primary", city: "Juba", level: "Primary", x: 110, y: 66,
    img: "field/juba-students-3", alt: "A teacher with students in a Juba classroom" },
  { name: "Juba Integrated High", city: "Juba", level: "Secondary", x: 168, y: 66,
    img: "schools/juba-high-2026", alt: "Students at Juba Integrated High" },
  { name: "Gulu Primary", city: "Gulu", level: "Primary", x: 176, y: 179,
    img: "schools/gulu-2026", alt: "Gulu Primary students" },
  { name: "Gulu Central High", city: "Gulu", level: "Secondary", x: 234, y: 179,
    img: "schools/gulu-central-2026", alt: "Students at Gulu Central High" },
  { name: "St. Gracious Secondary", city: "Lira", level: "Secondary", x: 285, y: 238,
    img: "schools/st-gracious", alt: "Students at St. Gracious Secondary" },
  { name: "Broader Vision School", city: "Entebbe", level: "Primary", x: 218, y: 347,
    img: "schools/broader-vision", alt: "Students at Broader Vision School" },
].map(s => ({ ...s, country: s.city === "Juba" ? "South Sudan" : "Uganda" }));

export function SchoolsMap() {
  const [selected, choose] = useState(0);
  const school = schools[selected];
  return (
    <div className="grid lg:grid-cols-[1.02fr_1fr] gap-6 lg:gap-10">
      <div className="relative aspect-[380/416] w-full max-w-xl mx-auto self-center" role="group" aria-label="Choose a school on the map">
        <svg aria-hidden="true" viewBox="0 0 380 416" className="w-full h-full font-display uppercase">
          <defs>
            <pattern id="map-dot" patternUnits="userSpaceOnUse" width="6" height="6">
              <circle r="1" cx="2" cy="2" fill="var(--orange)" opacity=".35" />
            </pattern>
          </defs>
          <path d="M0 0H380V124L328 132 303 114 270 129 227 126 188 112 159 111 140 122 101 125 71 111 31 113 0 130Z" fill="url(#map-dot)" />
          <path d="M0 130L31 113 71 111 101 125 140 122 159 111 188 112 227 126 270 129 303 114 328 132 380 124" stroke="currentColor" strokeWidth="1.4" strokeDasharray="5 4" fill="none" />
          <g fill="#b9dce3" stroke="#448299" strokeWidth="1">
            <path d="M129 416L143 388 173 380 180 364 198 371 221 363 233 382 256 358 277 376 298 368 314 381 305 416Z"/>
            <path d="M32 287L49 264 70 249 79 259 65 291 34 313 12 316Z"/>
            <path d="M150 291L197 275 228 282 254 276 239 290 199 291 172 302Z"/>
          </g>
          <path d="M97 0C96 34 131 42 139 66S109 98 107 120C96 167 78 147 75 195S62 223 75 255C103 248 114 232 142 251S130 277 176 289M223 289C236 311 288 302 267 328S259 350 258 371" stroke="#448299" strokeWidth="4" fill="none" />
          <g fontSize="19" fill="var(--ink)">
            <text x="139" y="34" textAnchor="middle">Juba</text>
            <text x="205" y="147" textAnchor="middle">Gulu</text>
            <text x="313" y="245">Lira</text>
            <text x="246" y="351">Entebbe</text>
          </g>
          <g fill="var(--purple)" fontSize="13" letterSpacing="2">
            <text x="225" y="75">South Sudan</text>
            <text x="20" y="354">Uganda</text>
          </g>
          <circle cx="167" cy="244" r="4" fill="var(--ink)" />
          <g className="normal-case" fontSize="13">
            <text x="175" y="249">Kiryandongo</text>
            <text x="53" y="212" fill="#245069" transform="rotate(-69 53 212)">White Nile</text>
            <text x="199" y="403" fill="#245069">Lake Victoria</text>
          </g>
          <path d="M350 58V24l-5 10 5-3 5 3-5-10" stroke="currentColor" strokeWidth="1.4"/><text x="346" y="17" fontSize="11">N</text>
        </svg>
        {schools.map((s, i) => (
          <button type="button" key={s.name} aria-label={`${i + 1}, ${s.name}`} aria-pressed={selected === i}
            aria-controls="school-profile" onClick={() => choose(i)}
            style={{ left: s.x / 3.8 + "%", top: s.y / 4.16 + "%" }}
            className="absolute -translate-x-1/2 -translate-y-1/2 grid place-items-center min-w-11 min-h-11 size-[12%] rounded-full focus-visible:outline-4 focus-visible:outline-purple">
            <span className={"rounded-full border-2 border-ink grid place-items-center font-display shadow-[2px_3px_0_var(--ink)] motion-safe:transition-transform " +
              (selected === i ? "bg-purple text-paper scale-110 size-9 md:size-11" : "bg-orange text-ink size-8 md:size-10 hover:scale-110")}>{i + 1}</span>
          </button>
        ))}
        <small className="absolute bottom-1 left-1 text-ink-muted text-[11px]">Not to scale</small>
      </div>
      <div className="self-center min-w-0">
        <div id="school-profile" aria-live="polite" aria-atomic="true">
          <div className="relative aspect-[16/10] border-2 border-ink bg-ink shadow-[4px_5px_0_var(--orange)]">
            <Image key={school.img} src={"/photos/" + school.img + ".jpg"} alt={school.alt} fill sizes="(max-width: 1023px) 92vw, 525px" className="object-cover object-[center_32%]" />
            <span className="tape -top-2 left-1/2 -translate-x-1/2" aria-hidden />
          </div>
          <div className="mt-6 text-purple font-display uppercase tracking-widest text-sm">{school.city}, {school.country} · {school.level}</div>
          <h3 className="font-display uppercase text-3xl sm:text-4xl mt-1">{school.name}</h3>
          {selected === 1 && <a className="inline-block py-3 underline underline-offset-4 text-purple" href="#news">Read about the national exam results →</a>}
        </div>
        <div className="grid grid-cols-2 gap-2 mt-4" role="group" aria-label="School directory">
          {schools.map((s,i) => (
            <button key={s.name} type="button" aria-pressed={i === selected} aria-controls="school-profile" onClick={() => choose(i)}
              className={"flex items-center text-left gap-2 border-2 border-ink p-2 min-h-14 text-sm leading-tight " + (i === selected ? "bg-purple text-white" : "bg-white hover:bg-orange/20")}>
              <span className="font-display text-xl">{i+1}</span><span>{s.name}</span>
            </button>
          ))}
        </div>
        <Link className="inline-flex items-center mt-5 py-3 text-purple font-display uppercase underline underline-offset-4" href="/donate">Fund a student year →</Link>
      </div>
    </div>
  );
}
