import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import InquiryForm from "@/components/InquiryForm";
import SiteHeader from "@/components/SiteHeader";
import { getVisaGuide, visaGuides } from "@/lib/visa-services";

type VisaServicePageProps = {
  params: Promise<{ slug: string }>;
};

export const instant = false;

export function generateStaticParams() {
  return visaGuides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: VisaServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getVisaGuide(slug);

  if (!guide) {
    return { title: "Visa service | My Dream Guide Immigration" };
  }

  return {
    title: `${guide.title} | My Dream Guide Immigration`,
    description: guide.description,
    alternates: { canonical: `/visa-services/${guide.slug}` },
  };
}

export default async function VisaServicePage({
  params,
}: VisaServicePageProps) {
  const { slug } = await params;
  const guide = getVisaGuide(slug);

  if (!guide) {
    notFound();
  }

  return (
    <div className="visa-home">
      <SiteHeader />
      <main>
        <section className="visa-guide-hero section-wrap">
          <div className="visa-guide-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/#services">Visa services</Link>
            <span aria-hidden="true">/</span>
            <span>{guide.label}</span>
          </div>
          <div className="visa-guide-hero-layout">
            <div>
              <div className="visa-eyebrow">{guide.label.toUpperCase()}</div>
              <h1>{guide.title}</h1>
              <p>{guide.overview}</p>
              <a className="visa-button visa-button-dark" href="#contact">
                Ask about this route <span aria-hidden="true">→</span>
              </a>
              <Link className="visa-checklist-route-link" href="/visa-checklist">
                Use the visa checklist builder <span aria-hidden="true">↗</span>
              </Link>
              <Link className="visa-checklist-route-link" href="/visa-tracker">
                Track your preparation stages <span aria-hidden="true">↗</span>
              </Link>
              <Link className="visa-checklist-route-link" href="/appointment-preparation">
                Prepare for an appointment <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <aside className="visa-guide-callout">
              <span className="visa-guide-callout-icon" aria-hidden="true">DE</span>
              <strong>Start with the right route</strong>
              <p>
                Requirements vary by application location and personal
                circumstances. Use the official links below to confirm current
                instructions before applying.
              </p>
              <Link href="/#services">Browse all visa services <span aria-hidden="true">↗</span></Link>
            </aside>
          </div>
        </section>

        <section className="visa-guide-panels section-wrap" aria-label="Route overview">
          <article className="visa-guide-panel">
            <div className="visa-eyebrow">WHO MAY EXPLORE THIS ROUTE</div>
            <h2>Could this fit your plans?</h2>
            <ul>
              {guide.whoMayExplore.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <p className="visa-guide-note">
              This is a starting point, not an eligibility decision. Your
              circumstances and current official rules determine the right route.
            </p>
          </article>
          <article className="visa-guide-panel">
            <div className="visa-eyebrow">TYPICAL DOCUMENT AREAS</div>
            <h2>What to start organising</h2>
            <ul>
              {guide.typicalDocuments.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <p className="visa-guide-note">
              This list is illustrative, not exhaustive. Follow the checklist
              from the German mission responsible for your application.
            </p>
          </article>
        </section>

        {guide.stepByStepGuide ? (
          <section className="visa-guide-roadmap section-wrap">
            <div className="visa-guide-roadmap-heading">
              <div className="visa-eyebrow">END-TO-END SELF-APPLICATION GUIDE</div>
              <h2>{guide.stepByStepGuide.title}</h2>
              <p>{guide.stepByStepGuide.introduction}</p>
            </div>
            <ol className="visa-guide-roadmap-list">
              {guide.stepByStepGuide.stages.map((stage, index) => (
                <li className="visa-guide-roadmap-stage" key={stage.title}>
                  <span className="visa-guide-roadmap-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{stage.title}</h3>
                    <p>{stage.description}</p>
                    <ul>
                      {stage.actions.map((action) => (
                        <li key={action}>{action}</li>
                      ))}
                    </ul>
                    {stage.sourceLinks && (
                      <div className="visa-guide-roadmap-links">
                        {stage.sourceLinks.map((source) => (
                          <a
                            href={source.url}
                            key={source.url}
                            rel="noreferrer"
                            target="_blank"
                          >
                            {source.label} <span aria-hidden="true">↗</span>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
            <p className="visa-guide-roadmap-note">
              {guide.stepByStepGuide.note}
            </p>
          </section>
        ) : (
          <section className="visa-guide-process">
            <div className="section-wrap visa-guide-process-layout">
              <div>
                <div className="visa-eyebrow visa-eyebrow-light">
                  PREPARATION PLAN
                </div>
                <h2>Take it one step at a time.</h2>
                <p>
                  We help you organise your preparation. The responsible German
                  authority decides the application and its outcome.
                </p>
              </div>
              <ol>
                {guide.preparationSteps.map((step, index) => (
                  <li key={step}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        <section className="visa-guide-support section-wrap">
          <div>
            <div className="visa-eyebrow">PREPARATION SUPPORT</div>
            <h2>Practical help for your preparation.</h2>
            <p>
              Guidance may cover these preparation areas, depending on the
              service you choose. Confirm the exact scope and fee with us
              before booking. We are not a government authority or law firm
              and cannot promise a visa outcome.
            </p>
          </div>
          <ul>
            {guide.supportAreas.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        <section className="visa-guide-costs section-wrap" id="fees">
          <div className="visa-eyebrow">FEES AND TIMING</div>
          <div className="visa-guide-cost-grid">
            <article>
              <h3>Government charges</h3>
              <p>
                Application fees and any third-party charges can change.
                Confirm the current amount and accepted payment method with the
                responsible mission or official provider.
              </p>
            </article>
            <article>
              <h3>My Dream Guide support</h3>
              <p>
                Consultancy fees depend on the support you choose. Ask us for
                the service scope and price in writing before you decide.
              </p>
            </article>
            <article>
              <h3>Appointment and decision time</h3>
              <p>
                Waiting and processing times vary by route, location and
                individual case. Check current official updates and avoid
                relying on a guaranteed decision date.
              </p>
            </article>
          </div>
          <Link className="visa-guide-cost-link" href="/visa-costs">
            Understand the cost factors <span aria-hidden="true">→</span>
          </Link>
        </section>

        <section className="visa-guide-sources section-wrap">
          <div>
            <div className="visa-eyebrow">OFFICIAL REFERENCES</div>
            <h2>Check the latest instructions.</h2>
            <p>
              These German government information pages are a useful starting
              point. Your responsible mission&apos;s current checklist and
              instructions take priority for your application.
            </p>
          </div>
          <ul>
            {guide.sourceLinks.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noreferrer">
                  {source.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="visa-faq">
          <div className="section-wrap visa-faq-layout">
            <div>
              <div className="visa-eyebrow">ROUTE QUESTIONS</div>
              <h2>Before you get started.</h2>
              <p>
                General guidance only. Verify your specific case with the
                responsible German mission or authority.
              </p>
            </div>
            <div className="visa-faq-list">
              {guide.faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}<span aria-hidden="true">+</span></summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <InquiryForm defaultService={guide.title} />

        <section className="visa-disclaimer section-wrap">
          <strong>Important:</strong> My Dream Guide Immigration is an
          independent guidance service, not a government agency or law firm.
          This page provides general information, not legal advice. Visa
          decisions are made by the responsible authorities; confirm current
          rules, fees and procedures with official German sources.
        </section>
      </main>
      <footer className="visa-footer">
        <div className="section-wrap">
          <Link className="visa-footer-brand" href="/">My Dream Guide Immigration</Link>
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
