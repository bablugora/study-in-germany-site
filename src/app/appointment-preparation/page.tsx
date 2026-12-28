import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { visaGuides } from "@/lib/visa-services";

export const metadata: Metadata = {
  title: "Germany Visa Appointment Preparation | My Dream Guide Immigration",
  description:
    "Prepare documents and plan for a Germany visa appointment or interview when required by the responsible mission.",
  alternates: { canonical: "/appointment-preparation" },
};

const appointmentSteps = [
  {
    title: "Confirm the correct appointment channel",
    description:
      "Use the German mission responsible for your place of application and the appointment channel it names. If a local service provider is used, reach it from the mission's official website.",
  },
  {
    title: "Read the appointment notice",
    description:
      "Check the appointment date, location, arrival instructions, permitted accompanying persons and any security or device rules in the confirmation you received.",
  },
  {
    title: "Recheck the current document checklist",
    description:
      "Use the latest route-specific checklist for your application location. Confirm the required forms, photographs, originals, copies, translations and document order before the appointment.",
  },
  {
    title: "Understand your own application",
    description:
      "Review the information and documents you are submitting. Be ready to explain your real purpose, plans and supporting evidence if asked.",
  },
  {
    title: "Follow instructions at the appointment",
    description:
      "Bring only what the official instructions request, answer truthfully and follow directions for document submission or biometrics where applicable.",
  },
  {
    title: "Keep the submission record",
    description:
      "Save receipts, tracking information and official contact details. Respond to later requests only through the channel named by the mission.",
  },
];

const routePreparation = [
  {
    slug: "student-visa",
    title: "Student visa",
    prompts: [
      "Be familiar with your chosen programme, institution and intended start date.",
      "Review admission conditions, academic background and study plan details in your file.",
      "If asked about funding, understand which evidence you provided and what it covers.",
    ],
  },
  {
    slug: "language-course-visa",
    title: "Language-course visa",
    prompts: [
      "Know the course provider, course schedule, purpose and planned dates in your application.",
      "Review how the course fits your stated plans and which documents support those plans.",
      "If asked, explain how you have arranged the funds and practical needs relevant to your route.",
    ],
  },
  {
    slug: "opportunity-card",
    title: "Opportunity Card",
    prompts: [
      "Understand which official eligibility path you are relying on and what evidence supports it.",
      "Review your qualification, work history and language documents for consistency.",
      "Be familiar with your job-search plan and the current conditions for the route.",
    ],
  },
  {
    slug: "family-reunification",
    title: "Family reunification",
    prompts: [
      "Review the relationship and sponsor information included in your application.",
      "Know which civil-status documents, translations or verification steps were requested.",
      "Prepare to explain your genuine family plans using facts relevant to your case.",
    ],
  },
  {
    slug: "ausbildung",
    title: "Ausbildung and vocational training",
    prompts: [
      "Be familiar with the occupation, training provider, start date and written agreement.",
      "Review the training terms and the education or language evidence in your file.",
      "If asked about finances, understand how the training terms and any additional evidence relate to your plan.",
    ],
  },
  {
    slug: "career-settlement",
    title: "Career and settlement",
    prompts: [
      "Identify the exact work or residence route you are applying under.",
      "Review your current status, qualifications and any job or contract documents submitted.",
      "Understand the route conditions and which evidence supports your intended next step.",
    ],
  },
];

const conversationPrompts = [
  "What is the purpose of your application and why does this route fit your plan?",
  "What are the key dates, programme, training or employment details in your documents?",
  "Can you explain the supporting evidence you submitted and how it relates to your case?",
  "If relevant, how have you arranged funding, insurance or accommodation?",
  "Are the details you give consistent with your forms and supporting documents?",
];

const officialLinks = [
  {
    label: "German Federal Foreign Office: Visa information",
    url: "https://www.auswaertiges-amt.de/en/visa-service",
  },
  {
    label: "Make it in Germany: Visa for studying",
    url: "https://www.make-it-in-germany.com/en/visa-residence/types/studying",
  },
  {
    label: "Make it in Germany: Visa for language acquisition",
    url: "https://www.make-it-in-germany.com/en/visa-residence/types/other/language-acquisition",
  },
  {
    label: "Make it in Germany: The Opportunity Card",
    url: "https://www.make-it-in-germany.com/en/visa-residence/types/opportunity-card",
  },
  {
    label: "Make it in Germany: Family reunification",
    url: "https://www.make-it-in-germany.com/en/visa-residence/family-reunification",
  },
  {
    label: "Make it in Germany: Visa for vocational training",
    url: "https://www.make-it-in-germany.com/en/visa-residence/types/training",
  },
];

export default function AppointmentPreparationPage() {
  return (
    <div className="visa-home">
      <SiteHeader />
      <main>
        <section className="arrival-guide-hero section-wrap">
          <div className="visa-guide-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Appointment preparation</span>
          </div>
          <div className="arrival-guide-hero-layout">
            <div>
              <div className="visa-eyebrow">BEFORE YOUR APPLICATION APPOINTMENT</div>
              <h1>Prepare clearly. Answer honestly.</h1>
              <p>
                Use this guide to organise the appointment steps and your
                application details. An interview or biometric step may apply
                only when the responsible mission requires it.
              </p>
              <Link className="visa-button visa-button-dark" href="/visa-checklist">
                Open the visa checklist builder <span aria-hidden="true">→</span>
              </Link>
            </div>
            <aside className="arrival-guide-callout">
              <span>NO ONE-SIZE-FITS-ALL PROCESS</span>
              <strong>Follow your mission&apos;s current instructions.</strong>
              <p>
                Appointment systems, requested documents and interview
                procedures can differ by visa route and application location.
                A guide cannot reserve a slot or guarantee an outcome.
              </p>
            </aside>
          </div>
        </section>

        <section className="arrival-guide-section section-wrap">
          <div className="visa-cost-section-heading">
            <div className="visa-eyebrow">APPOINTMENT ROADMAP</div>
            <h2>Work through the official steps in order.</h2>
            <p>
              Use the information in your appointment confirmation and the
              latest checklist from the mission responsible for where you
              apply.
            </p>
          </div>
          <div className="arrival-guide-card-grid">
            {appointmentSteps.map((step, index) => (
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
                IF AN INTERVIEW OR QUESTIONS ARE REQUIRED
              </div>
              <h2>Know your facts. Do not memorise a script.</h2>
              <p>
                Not every applicant has the same interview process. If you are
                asked questions, answer truthfully in your own words and refer
                to the real information in your application.
              </p>
            </div>
            <ul className="appointment-conversation-list">
              {conversationPrompts.map((prompt) => (
                <li key={prompt}>{prompt}</li>
              ))}
            </ul>
            <p className="appointment-honesty-note">
              Do not invent details, hide relevant facts or use a prepared
              answer that does not match your situation. No website or adviser
              can provide guaranteed interview questions or promise a visa
              decision.
            </p>
          </div>
        </section>

        <section className="arrival-guide-section section-wrap">
          <div className="visa-cost-section-heading">
            <div className="visa-eyebrow">PREPARE FOR YOUR ROUTE</div>
            <h2>Review the topics connected to your application.</h2>
            <p>
              These are preparation prompts—not predictions of what an officer
              will ask. Open your route guide and compare it with your official
              checklist.
            </p>
          </div>
          <div className="arrival-guide-route-grid">
            {routePreparation.map((route) => {
              const guide = visaGuides.find((item) => item.slug === route.slug);
              const officialSource = guide?.sourceLinks[0];
              return (
                <article className="arrival-guide-route-card" key={route.slug}>
                  <h3>{route.title}</h3>
                  <ul>
                    {route.prompts.map((prompt) => <li key={prompt}>{prompt}</li>)}
                  </ul>
                  <div className="appointment-route-links">
                    <Link href={`/visa-services/${route.slug}`}>
                      Read route guide <span aria-hidden="true">→</span>
                    </Link>
                    {officialSource && (
                      <a
                        href={officialSource.url}
                        rel="noreferrer"
                        target="_blank"
                      >
                        Official information <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="arrival-guide-document-band">
          <div className="section-wrap arrival-guide-document-layout">
            <div>
              <div className="visa-eyebrow visa-eyebrow-light">
                BEFORE YOU LEAVE HOME
              </div>
              <h2>A final check for appointment day.</h2>
              <p>
                Use the mission&apos;s specific instructions over any generic
                checklist. Do not bring or send extra sensitive documents
                unless an official process asks for them.
              </p>
            </div>
            <ul>
              <li>Appointment confirmation and the official location details</li>
              <li>Current route checklist, forms and requested photographs</li>
              <li>Originals, copies and translations in the requested format</li>
              <li>Payment method or receipt only as stated in the instructions</li>
              <li>A secure record of submitted documents and official contact details</li>
            </ul>
          </div>
        </section>

        <section className="visa-faq">
          <div className="section-wrap visa-faq-layout">
            <div>
              <div className="visa-eyebrow">COMMON QUESTIONS</div>
              <h2>Before the appointment.</h2>
              <p>
                The responsible German mission decides its own application
                process and requirements.
              </p>
            </div>
            <div className="visa-faq-list">
              <details>
                <summary>
                  Does every applicant have an interview?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  No. Whether an interview, biometrics or another step applies
                  depends on the route and the responsible mission&apos;s
                  process. Follow the appointment notice and official
                  instructions you receive.
                </p>
              </details>
              <details>
                <summary>
                  Can you tell me the exact questions I will be asked?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  No one can reliably promise exact questions. Review your
                  application and supporting documents so you can explain your
                  real plans clearly if asked.
                </p>
              </details>
              <details>
                <summary>
                  Should I use a memorised answer?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  Prepare by understanding your own documents and plans. Give
                  honest answers in your own words rather than memorising a
                  script or making claims that are not true.
                </p>
              </details>
              <details>
                <summary>
                  Can a consultant guarantee an appointment or visa approval?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  No. Appointment access and visa decisions are controlled by
                  the relevant official process. Be cautious of anyone who
                  promises a slot or outcome in exchange for an unofficial
                  payment.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="arrival-guide-sources section-wrap">
          <div>
            <div className="visa-eyebrow">OFFICIAL STARTING POINTS</div>
            <h2>Use the mission responsible for your application.</h2>
            <p>
              The responsible mission&apos;s current route checklist,
              appointment notice and local instructions take priority. Use
              these government information pages as background, then confirm
              the process for your location.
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
            <div className="visa-eyebrow">CONTINUE PREPARING</div>
            <h2>Track your steps and document areas.</h2>
          </div>
          <div>
            <p>
              Use the browser-based tracker for your personal progress and the
              checklist builder for document preparation. Neither submits an
              application or contacts an authority.
            </p>
            <Link href="/visa-tracker">
              Open preparation tracker <span aria-hidden="true">→</span>
            </Link>
            <br />
            <Link href="/visa-checklist">
              Open visa checklist builder <span aria-hidden="true">→</span>
            </Link>
            <br />
            <Link href="/application-follow-up">
              What to do after submitting <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <section className="visa-disclaimer section-wrap">
          <strong>Important:</strong> This page provides general preparation
          information, not legal or immigration advice. Requirements,
          appointments and interviews vary by route and application location.
          Confirm current instructions with the responsible German mission.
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
