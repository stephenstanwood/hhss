import { charity } from "@/lib/giving";
import { SCHOOL_YEAR_ITEMS, SCHOOL_YEAR_TOTAL } from "@/lib/school-year";

export function DonorSheet() {
  return (
    <article className="donor-sheet hidden">
      <p className="font-display uppercase tracking-widest">Donor &amp; employer fact sheet</p>
      <h2 className="font-display text-4xl uppercase my-3">{charity.name}</h2>
      <p>Volunteer-run 501(c)(3) public charity · EIN <strong>{charity.ein}</strong></p>
      <p>{charity.address}</p>
      <h3>Six partner schools</h3>
      <p>In 2026, Helping Hands supported more than 1,500 students in South Sudan and Uganda. About 99 cents of every dollar go toward school costs.</p>
      <h3>One school year in Juba</h3>
      <table>
        <tbody>{SCHOOL_YEAR_ITEMS.map(line => <tr key={line.key}>
          <th scope="row">{line.label}</th><td>${line.amount}</td>
        </tr>)}</tbody>
        <tfoot><tr><th scope="row">Total per student</th><td>${SCHOOL_YEAR_TOTAL}</td></tr></tfoot>
      </table>
      <h3>Giving and matching</h3>
      <p>Give once or monthly at <a href="https://helpsouthsudan.org/donate">helpsouthsudan.org/donate</a> through PayPal. Or mail a check payable to {charity.name} at the address above.</p>
      <p>Search your workplace giving portal by EIN. Check the match deadline and keep your receipt.</p>
      <h3>Public records and questions</h3>
      <p>Form 990 filings · <a href={charity.filings}>{charity.filings.slice(8)}</a></p>
      <p>Contact · <a href="https://helpsouthsudan.org/contact">helpsouthsudan.org/contact</a></p>
    </article>
  );
}
