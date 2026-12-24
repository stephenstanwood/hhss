import { PageDetails, pageDetails } from "@/components/page-details";
import Image from "next/image";
import { EmployerMatch } from "@/components/giving-tools";
import { DonorSheet } from "@/components/donor-sheet";
import { MatchBanner } from "@/components/match-banner";
import { PayPalDonate } from "@/components/paypal-donate";
import { PayPalOverlay } from "@/components/paypal-overlay";
import { DonationReceipt } from "@/components/donation-receipt";
import { Reveal } from "@/components/reveal";
import { TornEdge } from "@/components/torn-edge";

export const metadata = pageDetails(
  "Donate",
  "99% of every donation reaches the children. Helping Hands for South Sudan is an all-volunteer 501(c)(3). Tax ID 82-5215402.",
  "/donate", "/photos/field/juba-classroom-2026.jpg", "Students in a classroom in Juba",
);

type Tier = { amount: number; headline: string; body: string; featured?: boolean };
const TIERS: Tier[] = [
  { amount: 500, headline: "A year of school", body: "One child's full year — tuition, books, uniform, meals, transportation, and exam fees. The whole package.", featured: true },
  { amount: 250, headline: "Tuition", body: "Tuition only for one student for a year." },
  { amount: 100, headline: "Meals", body: "Daily meals for one student for the school year." },
  { amount: 45, headline: "Books", body: "A year of textbooks and notebooks for one student." },
  { amount: 35, headline: "School uniform", body: "A school uniform for one student." },
  { amount: 30, headline: "Transportation", body: "A year of transportation to school for one student." },
  { amount: 25, headline: "School supplies", body: "Pens, paper, and supplies for one student for a term." },
  { amount: 15, headline: "National exam fee", body: "Fee to sit for the national exam, required to advance." },
];

export default function Donate() {
  return (
    <>
      <PageDetails page={metadata} />
      <MatchBanner placement="donate" />
      <section className="border-b-2 border-ink">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <div className="font-display uppercase tracking-[0.3em] text-sm text-purple mb-6">
                Donate
              </div>
              <h1 className="font-display uppercase tracking-tight leading-[0.85] text-[14vw] md:text-[10vw] lg:text-[8.5vw] text-ink">
                <span className="text-purple">99%</span><br />
                <span className="scribble">to the kids.</span><br />
                period.
              </h1>
              <p className="mt-8 text-lg md:text-xl text-ink-soft max-w-xl leading-relaxed">
                We're an all-volunteer 501(c)(3). Operating expenses run about
                1%. The rest goes to tuition, uniforms, books, and meals.
              </p>
              <nav aria-label="Ways to give" className="flex flex-wrap gap-2 mt-6 font-display uppercase">
                <a href="#monthly" className="px-4 py-3 border-2 border-ink bg-purple text-white shadow-[3px_3px_0_var(--ink)]">Give $42/mo</a>
                <a href="#tiers" className="px-4 py-3 border-2 border-ink hover:bg-orange/20">One-time tiers</a>
                <a href="#employer-match" className="px-4 py-3 border-2 border-ink hover:bg-orange/20">Employer match</a>
              </nav>
            </div>
            <div className="lg:col-span-5">
              <div className="bg-paper border-2 border-ink p-6 md:p-8 shadow-[8px_8px_0_var(--ink)]">
                <div className="font-display uppercase tracking-[0.2em] text-xs text-red mb-2">
                  Tax info
                </div>
                <div className="space-y-1.5 text-[15px]">
                  <div>
                    <span className="text-ink-muted">EIN:</span>{" "}
                    <span className="font-mono">82-5215402</span>
                  </div>
                  <div>
                    <span className="text-ink-muted">Status:</span>{" "}
                    <span className="font-display uppercase tracking-wider text-purple">
                      501(c)(3) public charity
                    </span>
                  </div>
                  <div>
                    <span className="text-ink-muted">Founded:</span> 2018
                  </div>
                </div>
                <p className="text-xs text-ink-muted mt-4 leading-relaxed">
                  Donations to Helping Hands for South Sudan are
                  tax-deductible to the fullest extent allowed by law.
                  PayPal emails a receipt for gifts made online.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Where your gift goes" className="grid md:grid-cols-[3fr_2fr] w-full bg-purple text-paper border-b-2 border-ink">
        <Image
          src="/photos/field/juba-classroom-2026.jpg"
          alt="Students gathered in a classroom in Juba"
          width={2048} height={1536}
          sizes="(min-width: 768px) 60vw, 100vw"
          className="w-full h-auto self-center"
        />
        <div className="text-center px-5 py-10 self-center">
          <p className="font-display text-gold text-[clamp(6rem,17vw,19rem)] leading-none tracking-tight">99%</p>
          <h2 className="font-display text-3xl lg:text-5xl uppercase mt-3">Goes to the kids</h2>
          <p className="mt-5 text-lg">About 1% covers overhead.<br />Our volunteers take no salary.</p>
        </div>
      </section>

      {/* RECEIPT — what a year of school actually costs */}
      <section className="py-16 md:py-24 bg-paper-deep border-b-2 border-ink">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div>
              <div className="font-display uppercase tracking-[0.2em] text-xs text-red mb-3">
                What $500 buys
              </div>
              <h2 className="font-display uppercase tracking-tight text-4xl md:text-6xl leading-[0.95] mb-5">
                One full year<br />
                <span className="scribble">of school.</span>
              </h2>
              <p className="text-lg text-ink-soft leading-relaxed mb-5 max-w-md">
                Itemized. Not "operating expenses." Actual things a kid needs
                to be in school: a uniform, books, daily meals, a way to get
                there. Plus the teacher who teaches them.
              </p>
              <p className="text-[14px] text-ink-muted leading-relaxed max-w-md">
                Costs vary slightly by partner school and country. This is
                the line-item breakdown we use for budgeting at the Juba
                schools.
              </p>
            </div>
            <Reveal variant="stamp">
              <DonationReceipt />
            </Reveal>
          </div>
        </div>
      </section>

      {/* TIERS */}
      <section id="tiers" className="scroll-mt-24 py-16 md:py-24 border-b-2 border-ink">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-baseline justify-between mb-10">
            <h2 className="font-display uppercase tracking-tight text-4xl md:text-6xl">
              Pick a tier.
            </h2>
            <span className="font-hand text-xl text-ink-muted">
              what your gift does →
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {TIERS.map((t, i) => {
              const tilts = [-0.4, 0.5, -0.3, 0.4, -0.5, 0.3, -0.4, 0.5];
              const featured = t.featured === true;
              return (
                <article
                  key={t.amount}
                  className={`border-2 border-ink p-6 md:p-7 flex flex-col shadow-[6px_6px_0_var(--ink)] ${
                    featured ? "bg-purple text-paper sm:col-span-2 lg:col-span-1" : "bg-paper"
                  }`}
                  style={{ transform: `rotate(${tilts[i] ?? 0}deg)` }}
                >
                  <div
                    className={`font-display uppercase tracking-[0.2em] text-xs mb-2 ${
                      featured ? "opacity-80" : "text-ink-muted"
                    }`}
                  >
                    {t.headline}
                  </div>
                  <div className="font-display text-5xl md:text-6xl leading-none mb-3">
                    ${t.amount}
                  </div>
                  <p
                    className={`text-[14px] leading-relaxed mb-5 ${
                      featured ? "opacity-95" : "text-ink-soft"
                    }`}
                  >
                    {t.body}
                  </p>
                  <div className="mt-auto">
                    <PayPalDonate
                      amount={t.amount}
                      label={`Give $${t.amount}`}
                      variant={featured ? "secondary" : "primary"}
                    />
                  </div>
                </article>
              );
            })}
          </div>
          <p className="text-center text-sm text-ink-soft mt-9">Credit card, debit card or PayPal · No PayPal account required for guest checkout.</p>
        </div>
      </section>

      {/* MONTHLY — the compounding option */}
      <section id="monthly" className="scroll-mt-28 py-16 md:py-24 bg-ink text-paper border-b-2 border-ink relative overflow-hidden">
        <div className="absolute -right-24 -top-24 w-[420px] h-[420px] rounded-full bg-purple/30 blur-3xl pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-8">
              <div className="font-display uppercase tracking-[0.2em] text-xs text-orange mb-3">
                The steadiest way to help
              </div>
              <h2 className="font-display uppercase tracking-tight text-4xl md:text-6xl leading-[0.95] mb-5">
                $42 a month is<br />
                <span className="text-orange">a year of school.</span>
              </h2>
              <p className="text-lg text-paper/85 leading-relaxed max-w-2xl mb-3">
                One child&apos;s full year — tuition, books, uniform, meals,
                transport, exam fees — runs about $500. Spread over twelve
                months, that&apos;s $42. Monthly donors are how we promise a
                school we&apos;ll still be there next term.
              </p>
              <p className="text-[14px] text-paper/60 leading-relaxed max-w-2xl">
                On the PayPal page, tick{" "}
                <em>&ldquo;Make this a monthly donation&rdquo;</em>{" "}before you
                confirm.
              </p>
            </div>
            <div className="md:col-span-4">
              <PayPalOverlay label="Give monthly →" variant="primary" />
              <p className="text-center text-[13px] text-paper/60 mt-3">
                $42 is preset in the PayPal window. Pick monthly, or any
                amount and rhythm you like.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK + CUSTOM */}
      <EmployerMatch />
      <DonorSheet />
      <section className="py-16 md:py-24 bg-paper-deep">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 md:gap-14">
            <div>
              <h3 className="font-display uppercase tracking-tight text-3xl md:text-5xl leading-tight mb-5">
                Or pick{" "}<br />your own amount.
              </h3>
              <p className="text-ink-soft mb-7 max-w-md">
                Any amount, one-time or recurring. The PayPal window opens
                right here and the site waits underneath.
              </p>
              <PayPalOverlay label="Pick your amount →" variant="primary" />
              <p className="text-sm text-ink-soft mt-4">Credit card, debit card or PayPal · No PayPal account required for guest checkout.</p>
            </div>

            <div className="bg-paper border-2 border-ink p-7 md:p-8 shadow-[6px_6px_0_var(--ink)]">
              <div className="font-display uppercase tracking-[0.2em] text-xs text-purple mb-2">
                Other ways
              </div>
              <h3 className="font-display uppercase tracking-tight text-2xl md:text-3xl leading-tight mb-5">
                Mail a check, gift stock, employer match.
              </h3>
              <ul className="space-y-4 text-[15px] text-ink-soft leading-relaxed">
                <li>
                  <strong className="text-ink block">Check:</strong>
                  Made out to <em>Helping Hands for South Sudan</em>, mailed to:<br />
                  <span className="text-ink mt-1 block">
                    16575 Shannon Road<br />
                    Los Gatos, CA 95032
                  </span>
                </li>
                <li>
                  <strong className="text-ink block">Stock or DAF:</strong>
                  We accept stock gifts and donor-advised fund grants. EIN
                  82-5215402.
                </li>
                <li>
                  <strong className="text-ink block">Employer match:</strong>
                  <a href="#employer-match" className="text-purple underline">Find us in your workplace portal →</a>
                </li>
              </ul>
              <a
                href="mailto:helpinghandsforsouthsudan@gmail.com"
                className="mt-6 inline-flex items-center font-display uppercase tracking-wider text-sm border-b-2 border-ink hover:text-purple hover:border-purple pb-1"
              >
                Email us about a non-PayPal gift →
              </a>
            </div>
          </div>
        </div>
      </section>

      <TornEdge from="var(--paper-deep)" to="var(--purple)" />

      {/* TRANSPARENCY */}
      <section className="py-20 md:py-24 bg-purple text-paper">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display uppercase tracking-tight text-4xl md:text-6xl leading-[0.9] mb-6">
            Where your dollar goes.
          </h2>
          <div className="grid sm:grid-cols-2 gap-6 md:gap-8 mt-10 text-left">
            {[
              { pct: "~99%", label: "Direct school costs", body: "Tuition, uniforms, books, meals, straight to the partner schools." },
              { pct: "~1%", label: "Operating overhead", body: "We don't pay anyone a salary; the board is all-volunteer." },
            ].map((c) => (
              <div key={c.label} className="border-2 border-paper p-6">
                <div className="font-display text-5xl mb-1">{c.pct}</div>
                <div className="font-display uppercase tracking-[0.15em] text-xs opacity-80 mb-3">
                  {c.label}
                </div>
                <p className="text-[15px] opacity-95 leading-relaxed">
                  {c.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 border-t border-paper/25 pt-8 text-left">
            <div className="font-display uppercase tracking-[0.2em] text-xs opacity-70 mb-3">
              Don&apos;t take our word for it
            </div>
            <p className="text-[15px] opacity-90 leading-relaxed max-w-2xl">
              Our IRS filings are public record. Look us up by EIN{" "}
              <span className="font-mono">82-5215402</span> on{" "}
              <a
                href="https://projects.propublica.org/nonprofits/organizations/825215402"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-2 underline-offset-4 hover:opacity-75"
              >
                ProPublica&apos;s Nonprofit Explorer
              </a>{" "}
              — full Form 990s, revenue, and expenses, straight from the
              IRS — or in the{" "}
              <a
                href="https://apps.irs.gov/app/eos/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-2 underline-offset-4 hover:opacity-75"
              >
                IRS Tax-Exempt Organization Search
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
