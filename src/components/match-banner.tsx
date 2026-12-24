"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { matchEndsAt, matchIsOpen } from "@/lib/calendar";

export function MatchBanner({ placement }: { placement: "home" | "donate" | "builder" }) {
  // Static pages can outlive the campaign. Hide until the visitor's clock is known.
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let timer: number | undefined;
    function refresh() {
      window.clearTimeout(timer);
      const now = Date.now();
      setOpen(matchIsOpen(now));
      if (matchIsOpen(now)) timer = window.setTimeout(refresh, Math.min(matchEndsAt - now, 86400000));
    }
    refresh();
    window.addEventListener("pageshow", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pageshow", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  if (!open) return null;
  if (placement === "builder") return (
    <p data-match="builder" className="mt-6 bg-gold text-ink px-4 py-3 text-center font-semibold border-2 border-ink">
      Gifts through Dec 31 count toward the $60,000 year-end match.
    </p>
  );
  const home = placement === "home";
  return (
    <aside data-match={placement} className="bg-gold text-ink border-b-2 border-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap gap-x-6 gap-y-2 items-center justify-between">
        <span className="font-display uppercase tracking-wider text-sm">Year-end match · Through Dec 31</span>
        <p className="flex-1 basis-80 text-base leading-snug">
          Two supporters are matching year-end gifts, <strong>up to $60,000 in all.</strong>
          {!home && " Your gift helps pay January tuition."}
        </p>
        <Link className="font-display uppercase inline-flex items-center min-h-11 px-4 bg-ink text-paper hover:bg-purple" href={home ? "/donate" : "#tiers"}>
          {home ? "Give today" : "Choose a gift"} <span aria-hidden="true" className="ml-2">{home ? "→" : "↓"}</span>
        </Link>
      </div>
    </aside>
  );
}
