"use client";

import { useEffect, useState } from "react";

import { getJubaState } from "@/lib/calendar";

const ICON: Record<string, string> = {
  night: "☾",
  dawn: "☀",
  day: "☀",
  school: "☀",
  dusk: "☾",
};

const LABEL: Record<string, string> = {
  night: "after dark",
  dawn: "dawn",
  day: "daylight",
  school: "school day",
  dusk: "dusk",
};

export function JubaClock() {
  const [state, setState] = useState<{ time: string; phase: string } | null>(null);

  useEffect(() => {
    setState(getJubaState());
    const id = setInterval(() => setState(getJubaState()), 30_000);
    return () => clearInterval(id);
  }, []);

  if (!state) {
    // SSR placeholder, layout-stable
    return (
      <div className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1.5 shadow-[3px_3px_0_var(--ink)]">
        <span className="text-base leading-none">○</span>
        <span className="font-display uppercase tracking-[0.18em] text-[10px] leading-none">
          Live in Juba
        </span>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-1.5 shadow-[3px_3px_0_var(--ink)]">
      <span className="text-base leading-none" aria-hidden="true">
        {ICON[state.phase]}
      </span>
      <div className="flex items-baseline gap-1.5">
        <span className="font-display uppercase tracking-[0.18em] text-[10px] leading-none text-ink-muted">
          Juba
        </span>
        <span className="font-mono text-[12px] leading-none text-ink">
          {state.time}
        </span>
        <span className="font-hand text-[15px] leading-none text-purple">
          · {LABEL[state.phase]}
        </span>
      </div>
    </div>
  );
}
