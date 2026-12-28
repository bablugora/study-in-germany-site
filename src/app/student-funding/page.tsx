import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { studentFundingGuides } from "@/lib/student-funding";

export const metadata: Metadata = {
  title: "Germany Student Funding Guides | My Dream Guide Immigration",
  description:
    "Practical guides to student living costs, blocked accounts, scholarships and education loans for study plans in Germany.",
  alternates: { canonical: "/student-funding" },
};

export default function StudentFundingPage() {
  return (
    <div className="visa-home">
      <SiteHeader />
      <main>
        <section className="student-funding-hero section-wrap">
          <div className="visa-guide-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Student funding</span>
          </div>
          <div className="student-funding-hero-layout">
            <div>
              <div className="visa-eyebrow">STUDY IN GERMANY · FUNDING PLANNER</div>
              <h1>Plan your study budget with a clearer picture.</h1>
              <p>
                Explore living costs, proof of funds, scholarships and
                education loans. These practical guides help you prepare
                questions and compare options; official authorities and
                funding organisations set the current requirements.
              </p>
              <Link
                className="visa-button visa-button-dark"
                href="/visa-services/student-visa"
              >
                Open the student visa guide <span aria-hidden="true">→</span>
              </Link>
            </div>
            <aside className="student-funding-hero-note">
              <span>START HERE</span>
              <strong>Estimate costs first. Confirm visa proof separately.</strong>
              <p>
                Your living budget is personal. The financial documents for a
                visa are determined by the current instructions for your route
                and application location.
              </p>
            </aside>
          </div>
        </section>

        <section className="student-funding-overview section-wrap">
          <div className="visa-cost-section-heading">
            <div className="visa-eyebrow">FOUR FUNDING TOPICS</div>
            <h2>Choose what you need to plan next.</h2>
            <p>
              Start with a realistic cost estimate, then review the funding
              options relevant to your own study plan.
            </p>
          </div>
          <div className="student-funding-card-grid">
            {studentFundingGuides.map((guide) => (
              <Link
                className="student-funding-card"
                href={`/student-funding/${guide.slug}`}
                key={guide.slug}
              >
                <span>{guide.number} · {guide.label}</span>
                <h3>{guide.title}</h3>
                <p>{guide.summary}</p>
                <strong>Read this guide <span aria-hidden="true">→</span></strong>
              </Link>
            ))}
          </div>
        </section>

        <section className="student-funding-checklist">
          <div className="section-wrap student-funding-checklist-layout">
            <div>
              <div className="visa-eyebrow visa-eyebrow-light">
                A PRACTICAL ORDER
              </div>
              <h2>Plan before you pay or borrow.</h2>
              <p>
                Keep personal budgeting, funding decisions and visa evidence
                connected—but do not treat them as the same thing.
              </p>
            </div>
            <ol>
              <li><span>01</span> Confirm your course, city and likely start date.</li>
              <li><span>02</span> Estimate monthly and one-time costs using current local information.</li>
              <li><span>03</span> List only funding that is confirmed and available on time.</li>
              <li><span>04</span> Check the current visa financial-evidence instructions for your case.</li>
              <li><span>05</span> Review provider, scholarship or loan terms before you commit.</li>
            </ol>
          </div>
        </section>

        <section className="student-funding-sources section-wrap">
          <div className="visa-eyebrow">OFFICIAL FIRST</div>
          <h2>Use original sources for final decisions.</h2>
          <p>
            Rules, amounts, deadlines and product terms can change. Confirm
            them with the relevant German mission, university, scholarship
            organisation or lender before applying or transferring money.
          </p>
          <div>
            <a
              href="https://www.make-it-in-germany.com/en/study-vocational-training/studies-in-germany/requirements/financing"
              target="_blank"
              rel="noreferrer"
            >
              Make it in Germany: Financing your studies <span aria-hidden="true">↗</span>
            </a>
            <a
              href="https://www.make-it-in-germany.com/en/visa-residence/types/studying"
              target="_blank"
              rel="noreferrer"
            >
              Make it in Germany: Visa for studying <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="visa-disclaimer section-wrap">
          <strong>Important:</strong> These pages provide general planning
          information, not financial, legal or immigration advice. My Dream
          Guide Immigration is not a government agency, lender or scholarship
          awarding body. No loan, scholarship or visa outcome is guaranteed.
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
