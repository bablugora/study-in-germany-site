import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Germany Arrival Guide After Your Visa | My Dream Guide Immigration",
  description:
    "Practical steps for travel preparation, housing, local registration, insurance and study or work onboarding after a Germany visa decision.",
  alternates: { canonical: "/arrival-guide" },
};

const travelChecks = [
  {
    title: "Read the visa details carefully",
    description:
      "Check the spelling of your personal details, validity dates, entry conditions and any notes. If something is unclear or appears incorrect, ask the responsible mission before travelling.",
  },
  {
    title: "Confirm what your visa permits",
    description:
      "Check whether your visa covers the intended stay or whether a further residence-title step may apply after arrival. Follow the wording on your visa and current official instructions.",
  },
  {
    title: "Coordinate the arrival date",
    description:
      "Compare your travel plan with your course, training or employment start date, accommodation availability and any required in-person appointments.",
  },
  {
    title: "Keep essential items accessible",
    description:
      "Carry your passport, visa and key admission, employment, training or family documents safely. Keep secure copies separate from the originals.",
  },
];

const firstSteps = [
  {
    title: "Settle into confirmed accommodation",
    description:
      "Keep written booking or tenancy information and the contact details of the housing provider. Ask what address evidence the local registration office requires, if registration applies.",
  },
  {
    title: "Check local address-registration instructions",
    description:
      "Use the official website of your city or municipality to confirm whether and how you must register, the applicable time limit, appointment process and required documents. Local procedures differ.",
  },
  {
    title: "Check residence-title next steps",
    description:
      "If your visa instructions require a further local residence permit, check the competent foreigners authority's current process and dates. Do not rely on a general guide for a case-specific deadline.",
  },
  {
    title: "Confirm health-insurance coverage",
    description:
      "Check that the policy or coverage required for your route is active for the relevant dates, and ask your university, employer or insurer what additional steps apply.",
  },
  {
    title: "Complete your course or work onboarding",
    description:
      "Follow the university's enrolment instructions or your employer's agreed start process. Keep a copy of confirmations and ask the organisation about any missing step.",
  },
  {
    title: "Arrange practical contact and payment access",
    description:
      "Review options for a local phone number, everyday payments and banking through official providers. Requirements and access checks differ; use verified channels and keep funds available for initial expenses.",
  },
];

const routeNotes = [
  {
    title: "If you are arriving to study",
    items: [
      "Confirm enrolment dates and required documents directly with your institution.",
      "Ask the university which insurance evidence and student onboarding steps apply to your programme.",
      "Check housing move-in arrangements and local registration instructions for your city.",
      "If you use a blocked account or scholarship, follow the provider's or awarding body's official activation and payment instructions.",
    ],
  },
  {
    title: "If you are arriving for work or Ausbildung",
    items: [
      "Confirm the start date, work location and first-day instructions with your employer or training provider.",
      "Read the visa or residence-title conditions before starting work or changing your activity.",
      "Keep your signed contract or training agreement and the contact details of your workplace.",
      "Ask the employer which insurance, payroll and onboarding documents are needed.",
    ],
  },
  {
    title: "If you are joining family",
    items: [
      "Coordinate arrival, accommodation and local appointments with the family member in Germany.",
      "Keep relationship and sponsor documents accessible in case an authority asks for them.",
      "Check local insurance, registration and residence-title steps for each arriving family member.",
      "For children, ask the municipality or relevant institution about school or childcare arrangements.",
    ],
  },
  {
    title: "For other visa routes",
    items: [
      "Use the official conditions for your route to confirm permitted activities and any further local steps.",
      "Keep your visa, supporting documents and authority correspondence organised.",
      "Before changing your purpose, employer, course or location, check the effect with the competent authority.",
    ],
  },
];

const documentChecklist = [
  "Passport and visa",
  "Admission, course, employment, training or family documents relevant to your route",
  "Accommodation details and any address confirmation requested locally",
  "Health-insurance information",
  "Financial evidence and provider contact details, where relevant",
  "Copies of important authority or appointment correspondence",
];

const arrivalSources = [
  {
    label: "Make it in Germany: First steps in Germany",
    url: "https://www.make-it-in-germany.com/en/living-in-germany/first-steps",
  },
  {
    label: "Make it in Germany: Residence permit",
    url: "https://www.make-it-in-germany.com/en/visa-residence/living-permanently/residence-permit",
  },
  {
    label: "Make it in Germany: Studying in Germany",
    url: "https://www.make-it-in-germany.com/en/visa-residence/types/studying",
  },
  {
    label: "Make it in Germany: Vocational training visa",
    url: "https://www.make-it-in-germany.com/en/visa-residence/types/training",
  },
  {
    label: "Make it in Germany: Family reunification",
    url: "https://www.make-it-in-germany.com/en/visa-residence/family-reunification",
  },
];

export default function ArrivalGuidePage() {
  return (
    <div className="visa-home">
      <SiteHeader />
      <main>
        <section className="arrival-guide-hero section-wrap">
          <div className="visa-guide-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Germany arrival guide</span>
          </div>
          <div className="arrival-guide-hero-layout">
            <div>
              <div className="visa-eyebrow">AFTER YOUR VISA DECISION</div>
              <h1>Prepare for your first steps in Germany.</h1>
              <p>
                Use this practical guide to plan travel, accommodation and
                initial setup after your visa decision. The exact steps depend
                on your route, city and personal situation.
              </p>
              <Link className="visa-button visa-button-dark" href="/visa-tracker">
                Open your preparation tracker <span aria-hidden="true">→</span>
              </Link>
            </div>
            <aside className="arrival-guide-callout">
              <span>IMPORTANT</span>
              <strong>Follow your visa and local authority instructions.</strong>
              <p>
                There is no single arrival deadline or process that applies to
                every visa holder and every German city. Confirm local steps
                with the responsible office.
              </p>
            </aside>
          </div>
        </section>

        <section className="arrival-guide-section section-wrap">
          <div className="visa-cost-section-heading">
            <div className="visa-eyebrow">BEFORE YOU TRAVEL</div>
            <h2>Check the essentials before departure.</h2>
            <p>
              Avoid making assumptions from a generic timeline. Coordinate
              travel with the dates and conditions that apply to your case.
            </p>
          </div>
          <div className="arrival-guide-card-grid">
            {travelChecks.map((item, index) => (
              <article className="arrival-guide-card" key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="arrival-guide-first-steps">
          <div className="section-wrap">
            <div className="visa-cost-section-heading">
              <div className="visa-eyebrow visa-eyebrow-light">
                AFTER YOU ARRIVE
              </div>
              <h2>Work through the local setup steps.</h2>
              <p>
                These are common areas to check, not a universal order or
                exhaustive checklist. Your city, visa and institution or
                employer may have different instructions.
              </p>
            </div>
            <ol>
              {firstSteps.map((step, index) => (
                <li key={step.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="arrival-guide-section section-wrap">
          <div className="visa-cost-section-heading">
            <div className="visa-eyebrow">ROUTE-SPECIFIC REMINDERS</div>
            <h2>Focus on the steps that match your reason for travel.</h2>
            <p>
              Review only the route notes that apply to you and confirm all
              conditions using your official documents and current sources.
            </p>
          </div>
          <div className="arrival-guide-route-grid">
            {routeNotes.map((route) => (
              <article className="arrival-guide-route-card" key={route.title}>
                <h3>{route.title}</h3>
                <ul>
                  {route.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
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
              <h2>A small document folder can save time.</h2>
              <p>
                Keep originals safe and bring only what an office or
                institution asks you to provide. Do not send sensitive
                documents to unverified contacts.
              </p>
            </div>
            <ul>
              {documentChecklist.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </section>

        <section className="visa-faq">
          <div className="section-wrap visa-faq-layout">
            <div>
              <div className="visa-eyebrow">ARRIVAL QUESTIONS</div>
              <h2>Before you settle in.</h2>
              <p>
                Confirm local deadlines and requirements with the responsible
                German authority.
              </p>
            </div>
            <div className="visa-faq-list">
              <details>
                <summary>
                  Do I always need to apply for a residence permit after arrival?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  Not necessarily in the same way for every route. Check the
                  validity and conditions on your visa and the current
                  instructions for your case. If a local residence-title step
                  is required, follow the responsible foreigners authority&apos;s
                  process.
                </p>
              </details>
              <details>
                <summary>
                  When do I need to register my address?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  Registration requirements and appointment procedures are
                  administered locally and can differ. Check the official
                  website of the city or municipality where you live for the
                  applicable deadline and required documents.
                </p>
              </details>
              <details>
                <summary>
                  Can I start working or change my study plan after arrival?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  Do not assume that a visa permits every activity or change.
                  Check the conditions on your visa or residence title and ask
                  the competent authority before changing your purpose,
                  employer or course.
                </p>
              </details>
              <details>
                <summary>
                  Does this guide provide official deadlines?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  No. This is general preparation guidance. Use your visa,
                  responsible mission, city authority, university or employer
                  instructions for current deadlines and requirements.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="arrival-guide-sources section-wrap">
          <div>
            <div className="visa-eyebrow">OFFICIAL STARTING POINTS</div>
            <h2>Check the rules with the right authority.</h2>
            <p>
              For address registration, use the official site for your city or
              municipality. For residence-title steps, use the responsible
              foreigners authority. Your university or employer can confirm
              its own onboarding process.
            </p>
          </div>
          <ul>
            {arrivalSources.map((source) => (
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
            <div className="visa-eyebrow">KEEP PLANNING</div>
            <h2>Organise your earlier preparation steps.</h2>
          </div>
          <div>
            <p>
              Use the route tracker to note your personal progress and the
              checklist builder to organise document areas. Both are browser
              tools, not official decisions or requirements.
            </p>
            <Link href="/visa-tracker">
              Open preparation tracker <span aria-hidden="true">→</span>
            </Link>
            <br />
            <Link href="/visa-checklist">
              Open visa checklist builder <span aria-hidden="true">→</span>
            </Link>
            <br />
            <Link href="/appointment-preparation">
              Prepare for a visa appointment <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <section className="visa-disclaimer section-wrap">
          <strong>Important:</strong> This page provides general preparation
          information, not legal or immigration advice. Requirements, local
          procedures and deadlines can change. Confirm your situation with the
          responsible German authority.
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
