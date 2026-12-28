import Image from "next/image";
import Link from "next/link";
import { businessWhatsAppUrl } from "@/lib/contact";
import { studentFundingGuides } from "@/lib/student-funding";
import { visaGuides } from "@/lib/visa-services";

export default function SiteHeader() {
  return (
    <header className="portal-header section-wrap">
      <Link className="brand" href="/" aria-label="My Dream Guide Immigration home">
        <Image
          className="portal-brand-logo"
          src="/images/my-dream-guide-wordmark.png"
          alt="My Dream Guide Immigration"
          width={446}
          height={163}
          priority
        />
      </Link>
      <nav aria-label="Main navigation">
        <details className="portal-service-menu">
          <summary>
            <span className="portal-service-menu-desktop-label">Visa services</span>
            <span className="portal-service-menu-mobile-label">Menu</span>
            <span className="portal-service-menu-chevron" aria-hidden="true">⌄</span>
          </summary>
          <div className="portal-service-menu-panel">
            <div className="portal-service-menu-group">
              <span>VISA SERVICE PAGES</span>
              {visaGuides.map((guide) => (
                <Link href={`/visa-services/${guide.slug}`} key={guide.slug}>
                  {guide.title}
                </Link>
              ))}
            </div>
            <div className="portal-service-menu-group portal-service-menu-secondary">
              <span>STUDENT FUNDING GUIDES</span>
              <Link href="/student-funding">Funding overview</Link>
              {studentFundingGuides.map((guide) => (
                <Link href={`/student-funding/${guide.slug}`} key={guide.slug}>
                  {guide.title}
                </Link>
              ))}
            </div>
            <div className="portal-service-menu-group portal-service-menu-secondary">
              <span>MORE</span>
              <Link href="/appointment-preparation">Appointment preparation</Link>
              <Link href="/application-follow-up">After submitting your application</Link>
              <Link href="/arrival-guide">Germany arrival guide</Link>
              <Link href="/visa-checklist">Visa checklist builder</Link>
              <Link href="/visa-tracker">Visa preparation tracker</Link>
              <Link href="/visa-costs">Visa cost guide</Link>
              <Link href="/#process">Our process</Link>
              <Link href="/#stories">Client stories</Link>
              <Link href="/#faq">FAQs</Link>
            </div>
          </div>
        </details>
        <Link className="portal-nav-secondary" href="/#process">Our process</Link>
        <Link className="portal-nav-secondary" href="/#stories">Client stories</Link>
        <Link className="portal-nav-secondary" href="/#faq">FAQs</Link>
      </nav>
      <a className="header-cta" href={businessWhatsAppUrl} target="_blank" rel="noreferrer">
        WhatsApp us <span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}
