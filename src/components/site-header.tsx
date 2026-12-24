"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const NAV = [
  { href: "/our-story", label: "Our Story" },
  { href: "/about-south-sudan", label: "South Sudan" },
  { href: "/events", label: "Events & Press" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  const current = (href: string) => path === href ? "page" as const : undefined;

  useEffect(() => {
    if (!open) return;
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape" && !event.defaultPrevented) {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-paper/90 backdrop-blur border-b-2 border-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" aria-current={current("/")} onClick={() => setOpen(false)} className="flex items-center gap-2 sm:gap-3 group">
            <span className="block w-[36px] h-10 md:w-[43px] md:h-12 overflow-hidden" aria-hidden="true">
            <Image
              src="/logo/logo-color.png"
              alt=""
              width={96}
              height={54}
              className="h-10 md:h-12 w-auto max-w-none"
              priority
            />
            </span>
            <div className="leading-tight">
              <div className="font-display tracking-tight text-base md:text-lg uppercase text-ink">
                Helping Hands
              </div>
              <div className="font-display text-xs md:text-sm tracking-[0.2em] text-purple uppercase">
                for South Sudan
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href} aria-current={current(item.href)}
                href={item.href}
                className="font-display uppercase tracking-wider text-sm px-3 py-2 text-ink hover:text-purple transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/donate" aria-current={current("/donate")}
              className="ml-2 inline-flex items-center font-display uppercase tracking-wider text-sm bg-purple text-paper px-5 py-2.5 border-2 border-ink shadow-[3px_3px_0_var(--ink)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_var(--ink)] transition-all"
            >
              Donate
            </Link>
          </nav>

          <button
            type="button"
            ref={toggle}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls={open ? "mobile-nav" : undefined}
            className="lg:hidden p-2 -mr-2 min-h-11 min-w-11"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <span className="text-3xl leading-none" aria-hidden="true">×</span> : <>
            <span className="block w-7 h-[2.5px] bg-ink mb-1.5" />
            <span className="block w-7 h-[2.5px] bg-ink mb-1.5" />
            <span className="block w-7 h-[2.5px] bg-ink" />
            </>}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="lg:hidden border-t-2 border-ink bg-paper">
          <nav className="px-4 py-4 flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href} aria-current={current(item.href)}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-display uppercase tracking-wider text-base py-2 min-h-11 text-ink"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/donate" aria-current={current("/donate")}
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center font-display uppercase tracking-wider text-sm bg-purple text-paper px-5 py-3 border-2 border-ink"
            >
              Donate
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
