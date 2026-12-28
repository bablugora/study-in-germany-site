"use client";

import { type FormEvent, useState } from "react";
import { visaServices } from "@/lib/visa-services";
import { businessPhoneLabel, businessWhatsAppUrl } from "@/lib/contact";

export default function InquiryForm({
  defaultService,
}: {
  defaultService?: string;
}) {
  const [status, setStatus] = useState("");
  const [isError, setIsError] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setStatus("");
    setIsError(false);
    const form = event.currentTarget;
    const values = new FormData(form);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.get("name"),
          email: values.get("email"),
          phone: values.get("phone"),
          service: values.get("service"),
          message: values.get("message"),
          consent: values.get("consent") === "on",
        }),
      });
      const result = (await response.json()) as {
        message?: string;
        error?: string;
      };
      if (!response.ok) {
        setIsError(true);
        setStatus(result.error ?? "Could not submit your enquiry.");
      } else {
        form.reset();
        setStatus(result.message ?? "Your enquiry has been received.");
      }
    } catch {
      setIsError(true);
      setStatus("Could not reach the server. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="visa-contact section-wrap" id="contact">
      <div className="visa-contact-copy">
        <div className="visa-eyebrow">START A CONVERSATION</div>
        <h2>Let&apos;s plan<br />your next step.</h2>
        <p>
          Tell us which Germany visa route you are considering and where you
          are in the process. Our team can follow up about next steps.
        </p>
        <div className="visa-contact-note">
          <span aria-hidden="true">i</span>
          Please do not include passport numbers or other sensitive documents
          in this form.
        </div>
        <a
          className="visa-contact-whatsapp"
          href={businessWhatsAppUrl}
          target="_blank"
          rel="noreferrer"
        >
          Prefer WhatsApp? Message us at {businessPhoneLabel} <span aria-hidden="true">↗</span>
        </a>
      </div>
      <form className="visa-inquiry-form" onSubmit={submit}>
        <div className="visa-form-row">
          <label>
            <span>Full name</span>
            <input
              name="name"
              autoComplete="name"
              minLength={2}
              maxLength={80}
              required
            />
          </label>
          <label>
            <span>Email address</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
            />
          </label>
        </div>
        <div className="visa-form-row">
          <label>
            <span>Phone number with country code</span>
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              minLength={7}
              maxLength={25}
              placeholder="+91 98765 43210"
              required
            />
          </label>
          <label>
            <span>Germany visa service</span>
            <select name="service" defaultValue={defaultService ?? ""} required>
              <option value="" disabled>Select a visa service</option>
              {visaServices.map((service) => (
                <option key={service.title} value={service.title}>
                  {service.title}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label>
          <span>What would you like help with? (optional)</span>
          <textarea
            name="message"
            rows={4}
            maxLength={2000}
            placeholder="A short overview is enough. Do not include passport numbers or sensitive document details."
          />
        </label>
        <label className="visa-consent">
          <input name="consent" type="checkbox" required />
          <span>I agree to be contacted about this enquiry.</span>
        </label>
        <button className="visa-button visa-button-dark" type="submit" disabled={busy}>
          {busy ? "Submitting…" : "Send enquiry"} <span aria-hidden="true">→</span>
        </button>
        {status && (
          <p className={isError ? "portal-error" : "portal-notice"} role={isError ? "alert" : "status"}>
            {status}
          </p>
        )}
        <small className="visa-form-privacy">
          Before public launch, publish a privacy notice explaining how enquiry
          information is handled.
        </small>
      </form>
    </section>
  );
}
