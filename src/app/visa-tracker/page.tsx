import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import VisaProgressTracker, {
  type VisaTrackerRoute,
} from "@/components/VisaProgressTracker";
import { visaGuides } from "@/lib/visa-services";

export const metadata: Metadata = {
  title: "Germany Visa Preparation Tracker | My Dream Guide Immigration",
  description:
    "Track your own preparation stages and target dates for six Germany visa routes in your browser.",
  alternates: { canonical: "/visa-tracker" },
};

const trackerRoutes: VisaTrackerRoute[] = visaGuides.map((guide) => ({
  slug: guide.slug,
  title: guide.title,
  stages:
    guide.stepByStepGuide?.stages.map((stage, index) => ({
      id: `${guide.slug}-stage-${index + 1}`,
      title: stage.title,
      description: stage.description,
    })) ??
    guide.preparationSteps.map((step, index) => ({
      id: `${guide.slug}-stage-${index + 1}`,
      title: step,
      description:
        "Use this as a personal planning step and confirm current requirements with the responsible authority.",
    })),
  sourceLinks: guide.sourceLinks,
}));

export default function VisaTrackerPage() {
  return (
    <div className="visa-home">
      <SiteHeader />
      <main>
        <section className="visa-checklist-hero section-wrap">
          <div className="visa-guide-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Visa progress tracker</span>
          </div>
          <div className="visa-eyebrow">YOUR PREPARATION PLAN</div>
          <h1>Keep track of your next steps.</h1>
          <p>
            Choose a visa route, update each preparation stage and add your own
            target dates. These are personal planning dates—not official
            appointment availability, processing times or visa deadlines.
          </p>
        </section>

        <section className="visa-checklist-tool section-wrap">
          <VisaProgressTracker routes={trackerRoutes} />
        </section>

        <section className="visa-checklist-help section-wrap">
          <div>
            <div className="visa-eyebrow">PLAN, THEN VERIFY</div>
            <h2>Your progress is not an official decision.</h2>
          </div>
          <div>
            <p>
              Marking a stage complete records your own preparation only. It
              does not confirm that an authority accepted a document, granted
              an appointment or approved a visa. The responsible German
              authority decides your application.
            </p>
            <Link href="/visa-services/student-visa">
              Browse detailed visa route guides <span aria-hidden="true">→</span>
            </Link>
            <br />
            <Link href="/arrival-guide">
              Read the Germany arrival guide <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <section className="visa-disclaimer section-wrap">
          <strong>Privacy:</strong> Tracker statuses and target dates are saved
          on this device only. The tool does not upload documents or sync your
          progress to an account.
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
