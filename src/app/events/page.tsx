import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Events & Press",
  description:
    "Talks, videos, and press coverage. Helping Hands for South Sudan founder Gabriel Nyok speaks regularly to Bay Area groups when in California.",
  alternates: {
    canonical: "/events",
  },
};

type Talk = { date: string; venue: string; location: string; note?: string };

const TALK_HIGHLIGHTS: Talk[] = [
  { date: "Nov 23, 2025", venue: "Presbyterian Church of Los Gatos", location: "Los Gatos, CA", note: "Update on hundreds of children sponsored, head-count audits before tuition payments, and rising costs from civil unrest." },
  { date: "Dec 15, 2024", venue: "Presbyterian Church of Los Gatos", location: "Los Gatos, CA", note: "Food scarcity and immediate needs — windows, doors, dormitory bunk beds — at the new Juba schools." },
  { date: "Feb 2023", venue: "Board members visit East Africa", location: "Uganda + South Sudan", note: "Ron Dickel, Marion Dickel, and Rev. David Watermulder visit Gulu Primary, Gulu Central High, Juba Integrated Primary, and Panyndli Refugee Camp." },
  { date: "Jan 2023", venue: "Los Altos Christian School", location: "Los Altos, CA", note: "Students raised $2,000 in a fundraiser after Gabriel's visit." },
  { date: "Aug 28, 2022", venue: "Venture Christian Church", location: "Los Gatos, CA", note: "Talk led to sponsorship of education for six refugee children." },
  { date: "Oct 11, 2017", venue: "World Affairs Council panel", location: "San Francisco, CA", note: "Moderated by Jane Wales, CEO of World Affairs and the Global Philanthropy Forum." },
];

type Video = {
  embed: string;
  eyebrow: string;
  title: string;
  note: string;
};

const VIDEOS: Video[] = [
  {
    embed: "https://www.youtube-nocookie.com/embed/SPmvrtZbKGw?rel=0&modestbranding=1&vq=hd1080",
    eyebrow: "PCLG · 2018",
    title: "Gabriel tells his story.",
    note: "An 8-minute talk at Presbyterian Church of Los Gatos: Gabriel's journey out of South Sudan and the start of HHSS, in his own words.",
  },
  {
    embed: "https://www.youtube-nocookie.com/embed/FKVRHtWJimQ?start=1&rel=0&modestbranding=1&vq=hd1080",
    eyebrow: "Trip · Feb 2020",
    title: "A trip set to music.",
    note: "Short musical video from the team's February 2020 trip to South Sudan and Uganda: the camps, the schools, the kids.",
  },
];

export default function Events() {
  return (
    <>
      {/* HERO */}
      <section className="border-b-2 border-ink">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="font-display uppercase tracking-[0.3em] text-sm text-purple mb-6">
            Events &amp; press
          </div>
          <h1 className="font-display uppercase tracking-tight leading-[0.85] text-[14vw] md:text-[10vw] lg:text-[8.5vw] text-ink">
            Out in the<br />
            <span className="scribble scribble--purple">community.</span>
          </h1>
          <p className="mt-8 text-lg md:text-xl text-ink-soft max-w-2xl leading-relaxed">
            Gabriel lives in Uganda now and the work is mostly there, but he
            still comes back to California a few times a year for talks and
            updates. Recent talks and videos below.
          </p>
        </div>
      </section>

      {/* WATCH — embedded videos */}
      <section className="bg-ink text-paper py-16 md:py-24 border-b-2 border-ink">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="font-display uppercase tracking-[0.2em] text-xs text-paper/60 mb-3">
            Watch
          </div>
          <h2 className="font-display uppercase tracking-tight text-4xl md:text-6xl leading-[0.95] mb-10 md:mb-14">
            Gabriel and the work,<br />
            <span className="text-orange">on video.</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8 md:gap-10">
            {VIDEOS.map((v) => (
              <article key={v.embed}>
                <div className="aspect-video w-full bg-black border-2 border-paper/20 overflow-hidden">
                  <iframe
                    src={v.embed}
                    title={v.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                    loading="lazy"
                  />
                </div>
                <div className="mt-5">
                  <div className="font-display uppercase tracking-[0.15em] text-[11px] text-paper/60 mb-2">
                    {v.eyebrow}
                  </div>
                  <h3 className="font-display uppercase tracking-tight text-2xl md:text-3xl leading-tight mb-2">
                    {v.title}
                  </h3>
                  <p className="text-paper/75 leading-relaxed text-[15px]">
                    {v.note}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TALKS */}
      <section className="py-16 md:py-24 border-b-2 border-ink">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14 p-6 md:p-9 bg-purple text-paper border-2 border-ink shadow-[6px_6px_0_var(--ink)]">
            <h2 className="font-display uppercase text-3xl md:text-5xl">Invite Gabriel or a board member to speak</h2>
            <p className="mt-4 text-lg">Planning an event at your school, church, workplace or community group?</p>
            <Link href="/contact?topic=speaking" className="mt-4 inline-block py-3 text-gold font-display uppercase underline underline-offset-4">Tell us about your event →</Link>
          </div>

          <div className="flex items-baseline justify-between mb-6">
            <h2 className="font-display uppercase tracking-tight text-4xl md:text-6xl">
              Recent talks
            </h2>
            <span className="font-hand text-xl text-ink-muted">a few highlights</span>
          </div>
          <ul className="border-t-2 border-ink">
            {TALK_HIGHLIGHTS.map((t) => (
              <li
                key={`${t.date}-${t.venue}`}
                className="border-b border-ink/15 grid grid-cols-12 gap-4 py-5 items-baseline"
              >
                <div className="col-span-3 md:col-span-2 font-display uppercase tracking-[0.15em] text-xs md:text-sm text-purple">
                  {t.date}
                </div>
                <div className="col-span-9 md:col-span-7 font-display uppercase tracking-tight text-lg md:text-2xl leading-tight">
                  {t.venue}
                  {t.note && (
                    <span className="block font-body normal-case tracking-normal text-sm text-ink-soft mt-1">
                      {t.note}
                    </span>
                  )}
                </div>
                <div className="col-span-12 md:col-span-3 text-sm text-ink-soft md:text-right">
                  {t.location}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-ink text-paper">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display uppercase tracking-tight text-5xl md:text-7xl leading-[0.85] mb-6">
            Get the<br />
            <span className="text-orange">word out.</span>
          </h2>
          <p className="text-lg md:text-xl opacity-80 max-w-2xl mx-auto mb-9">
            Know a journalist or a group that should hear about the work?
            Send them this page. Or tell us.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center font-display uppercase tracking-wider text-lg bg-paper text-ink px-10 py-5 border-2 border-paper shadow-[6px_6px_0_var(--purple)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0_var(--purple)] transition-all"
          >
            Get in touch →
          </Link>
        </div>
      </section>
    </>
  );
}
