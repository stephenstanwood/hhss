"use client";

import { useState } from "react";
import Link from "next/link";
import { charity } from "@/lib/giving";

function Copy({ label, value }: { label: string; value: string }) {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("Copied!");
    } catch {
      setStatus("Select the text above to copy it.");
    }
  }
  return (
    <div className="flex flex-wrap gap-x-2 items-center justify-between border-b border-ink/25 py-3">
      <dl className="min-w-0 flex-1 basis-44">
        <dt className="font-display text-xs uppercase tracking-widest text-purple">{label}</dt>
        <dd className="select-all mt-1">{value}</dd>
      </dl>
      <div className="flex flex-wrap items-center gap-2">
        <button className="min-h-11 px-4 font-display uppercase bg-ink text-paper hover:bg-purple" onClick={copy} type="button" aria-label={"Copy " + label}>
          Copy
        </button>
        <span className="text-sm" role="status">{status}</span>
      </div>
    </div>
  );
}

export function EmployerMatch({ compact = false }: { compact?: boolean }) {
  return (
    <section id="employer-match" aria-labelledby="match-heading"
      className={"scroll-mt-28 text-left text-ink " + (compact ? "mx-auto max-w-xl mt-9" : "bg-[#f5b443] border-y-2 border-ink")}>
      <div className={compact ? "" : "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center"}>
        <div>
          <h2 id="match-heading" className={"font-display uppercase leading-none " + (compact ? "text-3xl" : "text-5xl md:text-7xl")}>
            {compact ? "Will your employer match your gift?" : "Double your gift at work"}
          </h2>
          <p className="mt-5 text-lg">Search for {charity.name} or our EIN in Benevity, YourCause, Bright Funds or your workplace giving portal. Check your employer’s rules and submit your PayPal receipt if requested.</p>
          {!compact && <>
            <p className="mt-6 text-lg">In 2021, the Black NVIDIA Network funded a full year of school for <strong>22 students.</strong></p>
            <Link className="inline-block py-4 font-display uppercase underline underline-offset-4" href="/contact?topic=corporate-match">Rally your workplace →</Link>
          </>}
        </div>
        <div className="relative bg-paper border-2 border-ink p-5 md:p-7 shadow-[6px_6px_0_var(--purple)] mt-6">
          <span className="tape -top-2 left-1/2 -translate-x-1/2" aria-hidden />
          <div>
            <Copy label="EIN" value={charity.ein} />
            {!compact && <><Copy label="Legal name" value={charity.name} /><Copy label="Mailing address" value={charity.address} /></>}
          </div>
          {compact ? <Link href="/donate#employer-match" className="inline-block pt-4 pb-2 underline text-purple">Get the name and mailing address →</Link> :
            <button type="button" onClick={() => window.print()} className="font-display mt-4 uppercase underline underline-offset-4 min-h-11">Print donor and employer fact sheet</button>}
        </div>
      </div>
    </section>
  );
}

export function ShareWork() {
  const [feedback, say] = useState("");
  const url = "https://helpsouthsudan.org/";
  async function share() {
    if (navigator.share) {
      try { await navigator.share({ title: charity.name, url }); return; }
      catch (error) { if (error instanceof Error && error.name === "AbortError") return; }
    }
    try { await navigator.clipboard.writeText(url); say("Copied!"); }
    catch { say("Copy this link to share the school program."); }
  }
  return <div className="mt-8">
    <button onClick={share} type="button" className="bg-purple text-paper font-display px-6 py-3 uppercase">Share the school program</button>
    <p role="status" className="mt-2">{feedback}</p>
    {feedback.startsWith("Copy ") && <a className="underline select-all" href={url}>{url}</a>}
    <div className="flex gap-6 justify-center text-purple">
      <a className="underline py-3" href="https://www.instagram.com/helpinghands4southsudan/">Instagram</a>
      <a className="underline py-3" href="https://www.youtube.com/@helpinghandsforsouthsudan">YouTube</a>
    </div>
  </div>;
}
