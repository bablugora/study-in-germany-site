import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import {
  getStudentFundingGuide,
  studentFundingGuides,
} from "@/lib/student-funding";

type StudentFundingTopicPageProps = {
  params: Promise<{ topic: string }>;
};

export const instant = false;

export function generateStaticParams() {
  return studentFundingGuides.map(({ slug }) => ({ topic: slug }));
}

export async function generateMetadata({
  params,
}: StudentFundingTopicPageProps): Promise<Metadata> {
  const { topic } = await params;
  const guide = getStudentFundingGuide(topic);

  if (!guide) {
    return { title: "Student funding guide | My Dream Guide Immigration" };
  }

  return {
    title: `${guide.title} | My Dream Guide Immigration`,
    description: guide.description,
    alternates: { canonical: `/student-funding/${guide.slug}` },
  };
}

export default async function StudentFundingTopicPage({
  params,
}: StudentFundingTopicPageProps) {
  const { topic } = await params;
  const guide = getStudentFundingGuide(topic);

  if (!guide) {
    notFound();
  }

  return (
    <div className="visa-home">
      <SiteHeader />
      <main>
        <section className="student-funding-hero section-wrap">
          <div className="visa-guide-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/student-funding">Student funding</Link>
            <span aria-hidden="true">/</span>
            <span>{guide.title}</span>
          </div>
          <div className="student-funding-hero-layout">
            <div>
              <div className="visa-eyebrow">{guide.label}</div>
              <h1>{guide.title}</h1>
              <p>{guide.introduction}</p>
              <Link
                className="visa-button visa-button-dark"
                href="/visa-services/student-visa"
              >
                Student visa route guide <span aria-hidden="true">→</span>
              </Link>
            </div>
            <aside className="student-funding-hero-note">
              <span>KEEP IN MIND</span>
              <strong>Current official instructions take priority.</strong>
              <p>{guide.importantNote}</p>
            </aside>
          </div>
        </section>

        {guide.slug === "scholarships" && (
          <aside className="student-funding-alert section-wrap">
            <strong>DAAD service-status notice · checked 27 December 2026</strong>
            <p>
              DAAD reports a temporary interruption affecting some websites
              and scholarship application systems. Check its official
              information page for current availability and deadline updates
              before relying on an application portal.
            </p>
            <a
              href="https://www.daad-interim.de/de/"
              target="_blank"
              rel="noreferrer"
            >
              Check the official DAAD notice <span aria-hidden="true">↗</span>
            </a>
          </aside>
        )}

        <section className="student-funding-article section-wrap">
          <div className="student-funding-article-grid">
            <div className="student-funding-article-body">
              {guide.sections.map((section) => (
                <article key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.bullets && (
                    <ul>
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
            <aside className="student-funding-steps">
              <div className="visa-eyebrow">YOUR NEXT STEPS</div>
              <ol>
                {guide.steps.map((step, index) => (
                  <li key={step.title}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <strong>{step.title}</strong>
                      <p>{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </section>

        <section className="student-funding-faq">
          <div className="section-wrap student-funding-faq-layout">
            <div>
              <div className="visa-eyebrow">COMMON QUESTIONS</div>
              <h2>Before you make a decision.</h2>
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

        <section className="student-funding-sources section-wrap">
          <div className="visa-eyebrow">REFERENCES AND NEXT GUIDE</div>
          <h2>Confirm details at the original source.</h2>
          <p>
            These references are starting points. The responsible mission,
            university, awarding organisation or lender has the final current
            instructions for its own process.
          </p>
          <div>
            {guide.sourceLinks.map((source) => (
              <a
                href={source.url}
                key={source.url}
                target="_blank"
                rel="noreferrer"
              >
                {source.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </section>

        <section className="student-funding-more section-wrap">
          <div>
            <div className="visa-eyebrow">KEEP PLANNING</div>
            <h2>Explore the other funding guides.</h2>
          </div>
          <div className="student-funding-more-links">
            {studentFundingGuides
              .filter((item) => item.slug !== guide.slug)
              .map((item) => (
                <Link href={`/student-funding/${item.slug}`} key={item.slug}>
                  {item.title} <span aria-hidden="true">→</span>
                </Link>
              ))}
            <Link href="/student-funding">
              All student funding guides <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <section className="visa-disclaimer section-wrap">
          <strong>Important:</strong> This page provides general planning
          information, not financial, legal or immigration advice. Confirm
          current rules and terms with the responsible organisation. No visa,
          scholarship or loan outcome is guaranteed.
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
