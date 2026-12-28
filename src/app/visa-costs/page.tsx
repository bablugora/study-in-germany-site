import type { Metadata } from "next";
import Link from "next/link";
import InquiryForm from "@/components/InquiryForm";
import SiteHeader from "@/components/SiteHeader";
import { visaGuides } from "@/lib/visa-services";

export const metadata: Metadata = {
  title: "Germany Visa Costs | My Dream Guide Immigration",
  description:
    "Understand the different costs to check for a Germany visa, from official charges to proof of funds and preparation support.",
  alternates: { canonical: "/visa-costs" },
};

const costFactors = [
  {
    number: "01",
    title: "Official application charges",
    description:
      "Visa fees and any local appointment-service charges depend on the route and application location. Check the current instructions from the responsible German mission.",
  },
  {
    number: "02",
    title: "Funds you may need to show",
    description:
      "Some routes ask for financial evidence. The required amount and accepted proof can change; money shown as proof is not automatically a fee paid to the government.",
  },
  {
    number: "03",
    title: "Documents and related services",
    description:
      "Translation, certification, language tests, insurance or other expenses may apply to some cases. Confirm which are actually required before paying.",
  },
  {
    number: "04",
    title: "Consultancy support",
    description:
      "My Dream Guide's charge depends on the support selected. Ask for the exact scope, price and applicable terms in writing before booking.",
  },
];

export default function VisaCostsPage() {
  return (
    <div className="visa-home">
      <SiteHeader />
      <main>
        <section className="visa-cost-hero section-wrap">
          <div className="visa-guide-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Visa cost guide</span>
          </div>
          <div className="visa-cost-hero-layout">
            <div>
              <div className="visa-eyebrow">COST PLANNING</div>
              <h1>What does a Germany visa journey cost?</h1>
              <p>
                There is no single total that fits every applicant. Route,
                application location and personal circumstances affect which
                charges and supporting expenses may apply.
              </p>
            </div>
            <aside className="visa-cost-callout">
              <span>IMPORTANT DISTINCTION</span>
              <strong>Fees are not the same as funds you need to show.</strong>
              <p>
                Check both separately, and confirm current requirements with
                the responsible German mission before making payments.
              </p>
            </aside>
          </div>
        </section>

        <section className="visa-cost-factors section-wrap">
          <div className="visa-cost-section-heading">
            <div className="visa-eyebrow">BUILD YOUR OWN ESTIMATE</div>
            <h2>Four cost areas to check.</h2>
            <p>
              Not every item applies to every route. Treat this as a planning
              checklist, not a quote or official fee schedule.
            </p>
          </div>
          <div className="visa-cost-factor-grid">
            {costFactors.map((factor) => (
              <article key={factor.number}>
                <span>{factor.number}</span>
                <h3>{factor.title}</h3>
                <p>{factor.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="visa-cost-funds">
          <div className="section-wrap visa-cost-funds-layout">
            <div>
              <div className="visa-eyebrow visa-eyebrow-light">
                BEFORE YOU PAY
              </div>
              <h2>Check the source and the scope.</h2>
            </div>
            <ul>
              <li>
                Confirm government fees and payment steps using the current
                instructions for your application location.
              </li>
              <li>
                Ask whether a quoted amount is an official charge, a third-party
                cost, proof of funds or a consultancy fee.
              </li>
              <li>
                Get the consultancy service scope and any refund terms in
                writing before you book.
              </li>
              <li>
                Avoid budgeting from a promised processing time or guaranteed
                visa outcome.
              </li>
            </ul>
          </div>
        </section>

        <section className="visa-cost-routes section-wrap">
          <div className="visa-cost-section-heading">
            <div className="visa-eyebrow">ROUTE-SPECIFIC DETAILS</div>
            <h2>Choose the visa route you are exploring.</h2>
            <p>
              Each guide has its own fee and timing notes plus links to
              government information. Always verify the latest local checklist.
            </p>
          </div>
          <div className="visa-cost-route-grid">
            {visaGuides.map((guide) => (
              <Link
                className="visa-cost-route-card"
                href={`/visa-services/${guide.slug}#fees`}
                key={guide.slug}
              >
                <span>{guide.label}</span>
                <strong>{guide.title}</strong>
                <small>
                  View route cost notes <span aria-hidden="true">→</span>
                </small>
              </Link>
            ))}
          </div>
        </section>

        <section className="student-funding-related section-wrap">
          <div>
            <div className="visa-eyebrow">STUDY PLANS</div>
            <h2>Planning finances for a Germany study route?</h2>
            <p>
              See separate guides for student living costs, proof of funds,
              scholarships and education loans.
            </p>
          </div>
          <Link href="/student-funding">
            Open student funding guides <span aria-hidden="true">→</span>
          </Link>
        </section>

        <InquiryForm />

        <section className="visa-disclaimer section-wrap">
          <strong>Important:</strong> This is general cost-planning information,
          not an official fee list or legal advice. Amounts and procedures can
          change. Confirm the current details with the responsible German
          mission and ask My Dream Guide to confirm its own service scope and
          pricing directly.
        </section>
      </main>
      <footer className="visa-footer">
        <div className="section-wrap">
          <Link className="visa-footer-brand" href="/">
            My Dream Guide Immigration
          </Link>
          <p>Thoughtful preparation for your next step in Germany.</p>
          <small>
            © 2026 My Dream Guide Immigration ·{" "}
            <Link href="/">Back to homepage</Link>
          </small>
        </div>
      </footer>
    </div>
  );
}
