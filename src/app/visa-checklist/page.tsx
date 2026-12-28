import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import VisaChecklistBuilder from "@/components/VisaChecklistBuilder";

export const metadata: Metadata = {
  title: "Germany Visa Checklist Builder | My Dream Guide Immigration",
  description:
    "Choose a Germany visa route, organise document preparation progress in your browser and print a personal checklist.",
  alternates: { canonical: "/visa-checklist" },
};

export default function VisaChecklistPage() {
  return (
    <div className="visa-home">
      <SiteHeader />
      <main>
        <section className="visa-checklist-hero section-wrap">
          <div className="visa-guide-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Visa checklist</span>
          </div>
          <div className="visa-eyebrow">YOUR PREPARATION TOOL</div>
          <h1>Build your visa document checklist.</h1>
          <p>
            Choose a route, mark your preparation progress and print or save a
            copy for yourself. These prompts are not an official or complete
            document list; confirm every requirement with the German mission
            responsible for your application.
          </p>
        </section>

        <section className="visa-checklist-tool section-wrap">
          <VisaChecklistBuilder />
        </section>

        <section className="visa-checklist-help section-wrap">
          <div>
            <div className="visa-eyebrow">OFFICIAL CHECKLIST FIRST</div>
            <h2>Use this as a planner, not an eligibility decision.</h2>
          </div>
          <div>
            <p>
              Requirements can depend on your route, application location and
              individual case. A “Ready” status only records your own
              preparation—it does not confirm that an authority has accepted a
              document or that a visa will be approved.
            </p>
            <Link href="/visa-services/student-visa">
              Browse detailed visa route guides <span aria-hidden="true">→</span>
            </Link>
            <br />
            <Link href="/visa-tracker">
              Track your preparation stages <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <section className="visa-disclaimer section-wrap">
          <strong>Privacy:</strong> Checklist status is stored on this device
          only. The tool does not upload documents or send checklist data to
          My Dream Guide. Do not enter sensitive personal details.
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
