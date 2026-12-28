import Link from "next/link";
import InquiryForm from "@/components/InquiryForm";
import SiteHeader from "@/components/SiteHeader";
import { businessPhoneLabel, businessWhatsAppUrl } from "@/lib/contact";
import { visaGuides } from "@/lib/visa-services";

const steps = [
  {
    number: "01",
    title: "Start with your plans",
    description:
      "Share your goal, current stage and questions so the team can understand what preparation support you are looking for.",
  },
  {
    number: "02",
    title: "Clarify the route",
    description:
      "Use current official guidance to identify the route and checklist to explore; the responsible authority confirms your requirements.",
  },
  {
    number: "03",
    title: "Organise your documents",
    description:
      "Prepare route-related documents and financial evidence. The level of review depends on the service you select.",
  },
  {
    number: "04",
    title: "Get ready for your appointment",
    description:
      "Prepare around the mission's current instructions. You submit your application; the authorities make the decision.",
  },
];

function VisaArtwork() {
  return (
    <div className="visa-hero-art">
      <div className="visa-art-orbit visa-art-orbit-one" />
      <div className="visa-art-orbit visa-art-orbit-two" />
      <svg
        className="visa-passport-art"
        viewBox="0 0 480 430"
        role="img"
        aria-label="Demo illustration of a Germany visa document and route map"
        fill="none"
      >
        <path
          d="M66 331c49-35 86-47 128-34 40 13 54 38 102 29 36-7 72-40 118-34v78H66v-39Z"
          fill="#D9E5CF"
        />
        <path
          d="M77 98c0-15 12-27 27-27h175c15 0 27 12 27 27v227c0 15-12 27-27 27H104c-15 0-27-12-27-27V98Z"
          fill="#315247"
        />
        <path
          d="M92 101c0-7 6-13 13-13h173c7 0 13 6 13 13v221c0 7-6 13-13 13H105c-7 0-13-6-13-13V101Z"
          fill="#3E6657"
        />
        <path
          d="M144 156c0-26 21-47 47-47s47 21 47 47-21 47-47 47-47-21-47-47Z"
          stroke="#D9F36A"
          strokeWidth="2"
        />
        <path
          d="M191 117c-12 11-18 25-18 39 0 15 6 29 18 40m0-79c12 11 18 25 18 39 0 15-6 29-18 40m-41-40h82m-76-24h70m-70 48h70"
          stroke="#D9F36A"
          strokeLinecap="round"
          strokeWidth="1.5"
        />
        <path d="M133 237h118m-118 17h87m-87 17h103" stroke="#C7D7CA" strokeLinecap="round" strokeWidth="3" />
        <path d="M133 303h117" stroke="#D9F36A" strokeLinecap="round" strokeWidth="2" />
        <path
          d="M282 116c43 2 65 19 75 45 13 33 4 55 27 70 15 10 34 8 54 7"
          stroke="#E77A55"
          strokeDasharray="5 8"
          strokeLinecap="round"
          strokeWidth="3"
        />
        <circle cx="282" cy="116" r="7" fill="#E77A55" />
        <circle cx="438" cy="238" r="8" fill="#D9F36A" />
        <path
          d="m423 238 15 16 15-16"
          stroke="#315247"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
        <path d="M329 298h86" stroke="#315247" strokeLinecap="round" strokeWidth="3" />
        <path d="M350 313h65" stroke="#91A78A" strokeLinecap="round" strokeWidth="3" />
        <circle cx="361" cy="93" r="17" fill="#E77A55" />
        <path d="m353 93 6 6 11-13" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        <path d="M66 370h360" stroke="#315247" strokeLinecap="round" strokeOpacity=".2" strokeWidth="2" />
      </svg>
      <div className="visa-art-note visa-art-note-top">
        <span className="visa-art-check">✓</span>
        <span><strong>Document checklist</strong><small>One step at a time</small></span>
      </div>
      <div className="visa-art-note visa-art-note-bottom">
        <span className="visa-art-index">DE</span>
        <span><small>YOUR NEXT STEP</small><strong>Clarify your visa route</strong></span>
      </div>
      <span className="visa-art-caption">Demo illustration · replace with your original media.</span>
    </div>
  );
}

export default function Home() {
  return (
    <div className="visa-home">
      <SiteHeader />
      <main>
        <section className="visa-hero section-wrap" id="home">
          <div className="visa-hero-copy">
            <div className="visa-eyebrow"><span /> GERMANY VISA GUIDANCE</div>
            <h1>
              A clearer visa path
              <br />
              <em>for your Germany plans.</em>
            </h1>
            <p>
              From student and language visas to the Opportunity Card, family
              reunification and Ausbildung, get practical help preparing your
              next steps with current official guidance.
            </p>
            <div className="visa-hero-actions">
              <a className="visa-button visa-button-dark" href="#contact">
                Talk to our visa team <span aria-hidden="true">→</span>
              </a>
              <a className="visa-text-link" href="#services">
                Explore visa services <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="visa-trust-note">
              <span aria-hidden="true">✓</span>
              Clear preparation support. No visa-outcome guarantees.
            </div>
          </div>
          <VisaArtwork />
        </section>

        <section className="visa-proof-strip" aria-label="Visa routes we support">
          <div className="section-wrap">
            <span>Student visa</span>
            <i />
            <span>Language visa</span>
            <i />
            <span>Opportunity Card</span>
            <i />
            <span>Family visa</span>
            <i />
            <span>Ausbildung</span>
          </div>
        </section>

        <section className="visa-services section-wrap" id="services">
          <div className="visa-section-heading">
            <div>
              <div className="visa-eyebrow">HOW WE CAN HELP</div>
              <h2>Different routes.<br />Careful preparation.</h2>
            </div>
            <p>
              Tell us what you are planning. We can help organise your
              paperwork and identify the current requirements to verify for
              your chosen German visa route.
            </p>
          </div>
          <div className="visa-service-grid">
            {visaGuides.map((service, index) => (
              <article className="visa-service-card" key={service.title}>
                <div className="visa-service-card-top">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span className="visa-service-arrow" aria-hidden="true">↗</span>
                </div>
                <div className="visa-service-label">{service.label}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href={`/visa-services/${service.slug}`}>
                  View route details <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
          <p className="visa-fine-print">
            Visa requirements depend on your category, nationality and
            circumstances. The responsible German authorities make all visa
            decisions.
          </p>
          <aside className="visa-cost-promo" aria-label="Germany visa cost guide">
            <div className="visa-cost-promo-copy">
              <div className="visa-eyebrow">PLAN YOUR BUDGET</div>
              <h2>What could your Germany visa journey cost?</h2>
            </div>
            <div className="visa-cost-promo-details">
              <p>
                Separate official charges, funds you may need to show,
                document expenses and consultancy fees.
              </p>
              <a href="/visa-costs">
                Understand the cost factors <span aria-hidden="true">→</span>
              </a>
            </div>
          </aside>
          <aside className="student-funding-promo">
            <div>
              <div className="visa-eyebrow">STUDY FUNDING</div>
              <h2>Living costs, scholarships, blocked accounts and loans.</h2>
            </div>
            <div>
              <p>
                Explore practical funding guides for Germany study plans.
                Verify amounts, deadlines and visa evidence with official
                sources before making commitments.
              </p>
              <Link href="/student-funding">
                Explore student funding guides <span aria-hidden="true">→</span>
              </Link>
            </div>
          </aside>
          <aside className="visa-checklist-promo">
            <div>
              <div className="visa-eyebrow">GET ORGANIZED</div>
              <h2>Build your personal visa document checklist.</h2>
            </div>
            <div>
              <p>
                Choose a visa route, track your preparation in this browser
                and print a copy. Confirm requirements with the responsible
                German mission.
              </p>
              <Link href="/visa-checklist">
                Open checklist builder <span aria-hidden="true">→</span>
              </Link>
            </div>
          </aside>
          <aside className="visa-tracker-promo">
            <div>
              <div className="visa-eyebrow">TRACK YOUR PREPARATION</div>
              <h2>See your next steps for each visa route.</h2>
            </div>
            <div>
              <p>
                Mark stages as you work through them and add your own target
                dates. They are planning notes, not official appointment or
                decision estimates.
              </p>
              <Link href="/visa-tracker">
                Open preparation tracker <span aria-hidden="true">→</span>
              </Link>
            </div>
          </aside>
          <aside className="arrival-guide-promo">
            <div>
              <div className="visa-eyebrow">AFTER YOUR VISA DECISION</div>
              <h2>Plan your first steps after arriving in Germany.</h2>
            </div>
            <div>
              <p>
                Review travel preparation, local setup and route-specific
                reminders. Confirm requirements with your city and responsible
                authorities.
              </p>
              <Link href="/arrival-guide">
                Read the Germany arrival guide <span aria-hidden="true">→</span>
              </Link>
            </div>
          </aside>
          <aside className="appointment-guide-promo">
            <div>
              <div className="visa-eyebrow">BEFORE YOUR APPOINTMENT</div>
              <h2>Prepare your documents and explain your plans clearly.</h2>
            </div>
            <div>
              <p>
                Review appointment steps and route-specific preparation
                prompts. Interviews apply only when the responsible mission
                requires them.
              </p>
              <Link href="/appointment-preparation">
                Open appointment guide <span aria-hidden="true">→</span>
              </Link>
            </div>
          </aside>
          <aside className="appointment-guide-promo">
            <div>
              <div className="visa-eyebrow">AFTER YOU SUBMIT</div>
              <h2>Know what to do while your application is being processed.</h2>
            </div>
            <div>
              <p>
                Keep your records, follow official status instructions and
                understand what to check when you receive a request or decision.
              </p>
              <Link href="/application-follow-up">
                Read the application follow-up guide <span aria-hidden="true">→</span>
              </Link>
            </div>
          </aside>
        </section>

        <section className="visa-process" id="process">
          <div className="section-wrap visa-process-layout">
            <div className="visa-process-copy">
              <div className="visa-eyebrow visa-eyebrow-light">YOUR PREPARATION JOURNEY</div>
              <h2>How far do we<br />walk with you?</h2>
              <p>
                From route questions to appointment preparation, support is
                shaped around the service you choose.
              </p>
              <a className="visa-button visa-button-lime" href="#contact">
                Tell us your plans <span aria-hidden="true">→</span>
              </a>
              <div className="visa-process-rings" aria-hidden="true"><i /><i /><i /></div>
            </div>
            <ol className="visa-steps">
              {steps.map((step) => (
                <li key={step.number}>
                  <span>{step.number}</span>
                  <div><h3>{step.title}</h3><p>{step.description}</p></div>
                </li>
              ))}
            </ol>
            <p className="visa-process-note">
              Before booking, confirm the service scope, fees and whether any
              post-submission support is included. No one can guarantee a visa
              decision.
            </p>
          </div>
        </section>

        <section className="visa-values section-wrap" id="about">
          <div>
            <div className="visa-eyebrow">WHY MY DREAM GUIDE</div>
            <h2>Preparation with<br />realistic guidance.</h2>
          </div>
          <div className="visa-values-copy">
            <p>
              Our published team profile highlights more than six years of
              experience across international education counselling,
              operations and marketing, with Germany-based support. We aim to
              make requirements understandable and help you prepare carefully
              without promising a decision only authorities can make.
            </p>
            <div className="visa-value-list">
              <div><span>01</span><strong>More than six years of team experience</strong><small>International education counselling, operations and marketing.</small></div>
              <div><span>02</span><strong>Germany-focused support</strong><small>Guidance for study, language, work and family pathways.</small></div>
              <div><span>03</span><strong>Official-source-first preparation</strong><small>Requirements can change; confirm your case with the responsible authority.</small></div>
            </div>
          </div>
        </section>

        <section className="visa-stories" id="stories">
          <div className="section-wrap">
            <div className="visa-section-heading visa-stories-heading">
              <div>
                <div className="visa-eyebrow">CLIENT STORIES · PLACEHOLDERS</div>
                <h2>Every Germany journey is personal.</h2>
              </div>
              <p>
                These are design placeholders, not real client stories. Add
                genuine videos, photos or reviews only after getting the
                client&apos;s permission.
              </p>
            </div>
            <div className="visa-stories-grid">
              <article className="visa-story-card">
                <div
                  className="visa-story-media visa-story-media-video"
                  role="img"
                  aria-label="Placeholder for an approved student journey video"
                >
                  <div className="visa-story-media-label">
                    <span>VIDEO SLOT</span>
                    <strong>Add an approved student story</strong>
                  </div>
                </div>
                <div className="visa-story-copy">
                  <span>DEMO SLOT · VIDEO</span>
                  <h3>Student journey</h3>
                  <p>Replace with a real video and caption after written permission.</p>
                </div>
              </article>
              <article className="visa-story-card">
                <div
                  className="visa-story-media visa-story-media-photo"
                  role="img"
                  aria-label="Placeholder for a consented client photo"
                >
                  <div className="visa-story-media-label">
                    <span>PHOTO SLOT</span>
                    <strong>Add a consented client photo</strong>
                  </div>
                </div>
                <div className="visa-story-copy">
                  <span>DEMO SLOT · PHOTO</span>
                  <h3>A moment from the journey</h3>
                  <p>Use an authentic image only when the client has approved its use.</p>
                </div>
              </article>
              <article className="visa-story-card">
                <div
                  className="visa-story-media visa-story-media-review"
                  role="img"
                  aria-label="Placeholder for an approved client review"
                >
                  <div className="visa-story-media-label">
                    <span>REVIEW SLOT</span>
                    <strong>Add genuine client feedback</strong>
                  </div>
                </div>
                <div className="visa-story-copy">
                  <span>DEMO SLOT · REVIEW</span>
                  <h3>Client feedback</h3>
                  <p>Publish the client&apos;s real words with permission; do not imply guaranteed results.</p>
                </div>
              </article>
            </div>
            <p className="visa-stories-note">
              No fictional testimonials, names or outcomes are shown in these
              placeholders.
            </p>
          </div>
        </section>

        <section className="visa-faq" id="faq">
          <div className="section-wrap visa-faq-layout">
            <div>
              <div className="visa-eyebrow">GOOD TO KNOW</div>
              <h2>Questions before<br />you get started.</h2>
              <p>Visa rules can change. Confirm your individual case with the responsible German mission or authority.</p>
            </div>
            <div className="visa-faq-list">
              <details>
                <summary>Can anyone guarantee my visa will be approved?<span>+</span></summary>
                <p>No. Visa decisions are made by the responsible authorities. A consultant can support preparation but cannot guarantee an outcome.</p>
              </details>
              <details>
                <summary>Which documents will I need?<span>+</span></summary>
                <p>The checklist depends on your visa category, nationality and circumstances. Confirm the latest requirements with the German mission responsible for your application.</p>
              </details>
              <details>
                <summary>Can you help with blocked-account preparation?<span>+</span></summary>
                <p>We can help you understand the financial-proof steps for your route. Provider options, amounts and accepted evidence can change, so verify current details with official sources.</p>
              </details>
              <details>
                <summary>Do you submit my visa application for me?<span>+</span></summary>
                <p>We provide preparation guidance. You must follow the appointment and submission instructions from the responsible authority.</p>
              </details>
            </div>
          </div>
        </section>

        <InquiryForm />

        <section className="visa-disclaimer section-wrap">
          <strong>Important:</strong> My Dream Guide Immigration is an
          independent guidance service, not a government agency or law firm.
          This website provides general information, not legal advice. Visa
          decisions are made by the responsible authorities; confirm current
          rules, fees and procedures with official German sources.
        </section>
      </main>
      <footer className="visa-footer">
        <div className="section-wrap">
          <a className="visa-footer-brand" href="#home">My Dream Guide Immigration</a>
          <p>Thoughtful preparation for your next step in Germany.</p>
          <small>
            © 2026 My Dream Guide Immigration ·{" "}
            <a href="https://mydreamguideimmigration.com/">mydreamguideimmigration.com</a>
            {" · "}
            <a href={businessWhatsAppUrl} target="_blank" rel="noreferrer">
              WhatsApp {businessPhoneLabel}
            </a>
          </small>
        </div>
      </footer>
    </div>
  );
}
