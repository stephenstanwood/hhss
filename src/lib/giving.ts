import { SCHOOL_YEAR_ITEMS, SCHOOL_YEAR_TOTAL } from "./school-year";

export const charity = {
  name: "Helping Hands for South Sudan",
  ein: "82-5215402",
  address: "16575 Shannon Road, Los Gatos, CA 95032",
  filings: "https://projects.propublica.org/nonprofits/organizations/825215402",
};

export function giftLabel(selected: ReadonlyMap<string, number>) {
  const list = SCHOOL_YEAR_ITEMS.filter(item => selected.has(item.key)).map(item => item.short);
  return [charity.name, ...list].join(" · ").slice(0, 127);
}

// A URL is not payment verification. Give a budget comparison only.
export function budgetComparison(raw: string | null) {
  if (!raw || !/^\d{1,7}(?:\.\d{1,2})?$/.test(raw)) return null;
  const amount = Number(raw);
  if (amount <= 0) return null;
  const dollars = new Intl.NumberFormat("en-US", {style: "currency", currency: "USD",
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2}).format(amount);
  const item = SCHOOL_YEAR_ITEMS.find(line => line.amount === amount);
  if (item) return dollars + " matches the budget for " + item.label.toLowerCase() + " for one student in Juba.";
  if (amount === SCHOOL_YEAR_TOTAL) return dollars + " matches the cost of one full school year in Juba.";
  if (amount === 42) return "$42 a month adds up to $504 in a year, enough to cover one student’s school year in Juba.";
  return dollars + " can help with the $" + SCHOOL_YEAR_TOTAL + " cost of a school year in Juba.";
}

