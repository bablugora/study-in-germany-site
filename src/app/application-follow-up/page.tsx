import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { visaGuides } from "@/lib/visa-services";

export const metadata: Metadata = {
  title: "After Submitting a Germany Visa Application | My Dream Guide Immigration",
  description:
    "Understand practical next steps after submitting a Germany visa application, including official follow-up, document requests and decisions.",
  alternates: { canonical: "/application-follow-up" },
};

const followUpSteps = [
  {
    title: "Keep your submission record",
    description:
      "Save the submission confirmation, receipt, reference number and any tracking details. Keep copies of the documents you submitted and note the official contact channel.",
  },
  {
    title: "Check status through the stated channel",
    description:
      "Use only the tracking system or status-enquiry process named by the responsible mission or its officially linked service provider. Share a reference number only through that verified channel.",
  },
  {
    title: "Respond to an official request",
    description:
      "If the mission asks for more information, read the whole request and follow its deadline, format and submission method. Send only what is requested and keep proof of your response.",
  },
  {
    title: "Review the written decision",
    description:
      "When you receive a decision, read all accompanying instructions. If a visa is issued, check its details and conditions; if refused, read the reasons and any legal-remedy information carefully.",
  },
];

const waitingActions = [
  "Keep your application reference and official correspondence together.",
  "Check the mission's current instructions before contacting it about status.",
  "If your course, training, job or family plans change, use the official contact channel to ask what to do.",
  "Do not rely on unofficial messages, guaranteed processing dates or requests to pay an unverified person.",
  "Avoid sending extra sensitive documents unless an official process asks for them.",
];

const decisionPaths = [
  {
    title: "Your application is still being processed",
    items: [
      "There is no single processing time that applies to every route and application location.",
      "Use the reference or tracking details provided at submission and follow the mission's contact instructions.",
      "If the authority requests more information, respond by the stated deadline and keep a copy.",
    ],
  },
  {
    title: "Your visa is issued",
    items: [
      "Check your name, passport details, validity dates, entries and conditions on the visa.",
      "If information seems incorrect or unclear, contact the responsible mission before travel.",
      "Coordinate travel with your visa conditions and next steps; see the Germany arrival guide.",
    ],
  },
  {
    title: "Your application is refused",
    items: [
      "Read the complete refusal notice, stated reasons and any section explaining legal remedies.",
      "Procedures, responsible bodies and deadlines depend on the notice and current rules. Do not assume a particular review or court route is available.",
      "If considering legal action, promptly seek advice from a qualified immigration lawyer about the notice and applicable deadline.",
      "Before a new application, review the refusal reasons and correct or add relevant evidence truthfully. Check current official requirements and fees.",
    ],
  },
];

const officialLinks = [
  {
    label: "German Federal Foreign Office: Visa information",
    url: "https://www.auswaertiges-amt.de/en/visa-service",
  },
  {
    label: "Make it in Germany: Visa process",
    url: "https://www.make-it-in-germany.com/en/visa-residence/procedure/visa-process",
  },
];

export default function ApplicationFollowUpPage() {
  return (
    <div className="visa-home">
      <SiteHeader />
      <main>
        <section className="arrival-guide-hero section-wrap">
          <div className="visa-guide-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>After submitting your application</span>
          </div>
          <div className="arrival-guide-hero-layout">
            <div>
              <div className="visa-eyebrow">AFTER YOU SUBMIT</div>
              <h1>Know what to do while you wait.</h1>
              <p>
                Keep your submission records, follow official status
                instructions and respond carefully to any request. The process
                depends on your visa route, application location and the
                responsible German mission.
              </p>
              <Link className="visa-button visa-button-dark" href="/visa-tracker">
                Open your preparation tracker <span aria-hidden="true">→</span>
              </Link>
            </div>
            <aside className="arrival-guide-callout">
              <span>NO UNIVERSAL TIMELINE</span>
              <strong>Only the responsible authority can update your case.</strong>
              <p>
                This guide cannot check an application, predict a decision or
                speed up processing. Use the tracking and contact channels
                stated in your official submission information.
              </p>
            </aside>
          </div>
        </section>

        <section className="arrival-guide-section section-wrap">
          <div className="visa-cost-section-heading">
            <div className="visa-eyebrow">AFTER SUBMISSION</div>
            <h2>Keep each follow-up step clear and documented.</h2>
            <p>
              Follow the instructions you received with your application.
              These general steps do not replace the mission&apos;s process.
            </p>
          </div>
          <div className="arrival-guide-card-grid">
            {followUpSteps.map((step, index) => (
              <article className="arrival-guide-card" key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="arrival-guide-first-steps">
          <div className="section-wrap">
            <div className="visa-cost-section-heading">
              <div className="visa-eyebrow visa-eyebrow-light">
                WHILE YOUR CASE IS PENDING
              </div>
              <h2>Use verified channels and keep your records safe.</h2>
              <p>
                Do not treat unofficial status claims or estimated dates as an
                update from the authority.
              </p>
            </div>
            <ul className="appointment-conversation-list">
              {waitingActions.map((action) => <li key={action}>{action}</li>)}
            </ul>
          </div>
        </section>

        <section className="arrival-guide-section section-wrap">
          <div className="visa-cost-section-heading">
            <div className="visa-eyebrow">WHEN YOU HEAR BACK</div>
            <h2>Choose the next step that matches your decision.</h2>
            <p>
              Read the official message in full and follow any instructions or
              deadlines included with it.
            </p>
          </div>
          <div className="arrival-guide-route-grid">
            {decisionPaths.map((path) => (
              <article className="arrival-guide-route-card" key={path.title}>
                <h3>{path.title}</h3>
                <ul>
                  {path.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
                {path.title === "Your visa is issued" && (
                  <div className="appointment-route-links">
                    <Link href="/arrival-guide">
                      Read the Germany arrival guide <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="arrival-guide-document-band">
          <div className="section-wrap arrival-guide-document-layout">
            <div>
              <div className="visa-eyebrow visa-eyebrow-light">
                KEEP ACCESSIBLE
              </div>
              <h2>A simple record helps you follow up.</h2>
              <p>
                Store these items securely. Do not post application details or
                passport information publicly.
              </p>
            </div>
            <ul>
              <li>Application reference and submission confirmation</li>
              <li>Copies of submitted forms and supporting documents</li>
              <li>Official requests, your responses and proof of submission</li>
              <li>Decision notice and any instructions or legal-remedy information</li>
              <li>Verified contact details for the responsible mission</li>
            </ul>
          </div>
        </section>

        <section className="arrival-guide-section section-wrap">
          <div className="visa-cost-section-heading">
            <div className="visa-eyebrow">KEEP YOUR ROUTE DETAILS CONSISTENT</div>
            <h2>Return to the guide for your visa route.</h2>
            <p>
              Route details can matter if you receive a question or need to
              check what information you submitted.
            </p>
          </div>
          <div className="arrival-guide-route-grid">
            {visaGuides.map((guide) => (
              <article className="arrival-guide-route-card" key={guide.slug}>
                <h3>{guide.title}</h3>
                <p>{guide.description}</p>
                <div className="appointment-route-links">
                  <Link href={`/visa-services/${guide.slug}`}>
                    Open route guide <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="visa-faq">
          <div className="section-wrap visa-faq-layout">
            <div>
              <div className="visa-eyebrow">COMMON QUESTIONS</div>
              <h2>After you submit.</h2>
              <p>
                Your official submission notice and the responsible mission&apos;s
                current instructions take priority.
              </p>
            </div>
            <div className="visa-faq-list">
              <details>
                <summary>
                  How long will the decision take?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  Processing times vary by route, application location and
                  individual case. Check the responsible mission&apos;s current
                  information; this guide cannot estimate your decision date.
                </p>
              </details>
              <details>
                <summary>
                  Can I ask the mission for a status update?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  Follow the status-enquiry process and timing stated by the
                  mission. Use only its verified contact details and provide
                  the information it requests.
                </p>
              </details>
              <details>
                <summary>
                  What should I do if my application is refused?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  Read the refusal reasons and the legal-remedy information in
                  the notice. Available procedures and deadlines depend on
                  your case and current rules. Seek qualified legal advice
                  promptly if you are considering legal action.
                </p>
              </details>
              <details>
                <summary>
                  Can someone guarantee a decision or speed up my case?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  No adviser can guarantee a visa decision or processing
                  speed. Decisions and case handling belong to the responsible
                  authorities. Be cautious of unofficial payment or status
                  requests.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="arrival-guide-sources section-wrap">
          <div>
            <div className="visa-eyebrow">OFFICIAL STARTING POINTS</div>
            <h2>Check the instructions for your application location.</h2>
            <p>
              Use your responsible mission&apos;s own notice, current website and
              official contact process for status questions, additional
              documents and decision information.
            </p>
          </div>
          <ul>
            {officialLinks.map((source) => (
              <li key={source.url}>
                <a href={source.url} rel="noreferrer" target="_blank">
                  {source.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="visa-checklist-help section-wrap">
          <div>
            <div className="visa-eyebrow">CONTINUE YOUR PLAN</div>
            <h2>Prepare for the step that comes next.</h2>
          </div>
          <div>
            <p>
              Use the appointment guide before submission or the arrival guide
              if your visa is issued. These resources do not access or update
              your application.
            </p>
            <Link href="/appointment-preparation">
              Review appointment preparation <span aria-hidden="true">→</span>
            </Link>
            <br />
            <Link href="/arrival-guide">
              Open the Germany arrival guide <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <section className="visa-disclaimer section-wrap">
          <strong>Important:</strong> This page provides general information,
          not legal or immigration advice. It cannot check your case or
          guarantee a decision. Follow the responsible German mission&apos;s
          instructions; for a refusal or legal deadline, get qualified advice
          based on your notice.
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
