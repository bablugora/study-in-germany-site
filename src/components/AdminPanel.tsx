"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { inquiryStatuses, type InquiryStatus } from "@/lib/visa-services";

type Inquiry = {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  status: InquiryStatus;
  consentAt: number;
  createdAt: number;
};

const statusLabels: Record<InquiryStatus, string> = {
  new: "New",
  contacted: "Contacted",
  consultation_booked: "Consultation booked",
  qualified: "Qualified",
  closed: "Closed",
};

function formatReceivedAt(timestamp: number) {
  return `${new Date(timestamp).toISOString().slice(0, 16).replace("T", " ")} UTC`;
}

export default function AdminPanel() {
  const router = useRouter();
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");

  const loadInquiries = useCallback(async () => {
    const response = await fetch("/api/admin/inquiries");
    const result = (await response.json()) as {
      inquiries?: Inquiry[];
      error?: string;
    };
    if (!response.ok) {
      throw new Error(result.error ?? "Could not load enquiries.");
    }
    return result.inquiries ?? [];
  }, []);

  useEffect(() => {
    let active = true;
    loadInquiries()
      .then((items) => {
        if (active) setInquiries(items);
      })
      .catch((cause: unknown) => {
        if (active) {
          setError(cause instanceof Error ? cause.message : "Could not load enquiries.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [loadInquiries]);

  async function updateStatus(inquiry: Inquiry, status: InquiryStatus) {
    setBusyId(inquiry.id);
    setError("");
    try {
      const response = await fetch(`/api/admin/inquiries/${inquiry.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(result.error ?? "Could not update enquiry status.");
      }
      setInquiries((current) =>
        current.map((item) =>
          item.id === inquiry.id ? { ...item, status } : item,
        ),
      );
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Could not update enquiry status.",
      );
    } finally {
      setBusyId("");
    }
  }

  async function signOut() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/account");
    router.refresh();
  }

  const filteredInquiries = inquiries.filter((inquiry) =>
    `${inquiry.name} ${inquiry.email} ${inquiry.phone} ${inquiry.service}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  if (loading) {
    return <p className="portal-message">Loading visa enquiries…</p>;
  }
  if (error.startsWith("Sign in") || error.startsWith("Admin access")) {
    return (
      <section className="portal-empty">
        <h1 className="portal-title">Admin access required.</h1>
        <p className="portal-lead">{error}</p>
        <Link className="button button-dark" href="/account">Sign in</Link>
      </section>
    );
  }

  return (
    <section className="portal-content">
      <div className="visa-admin-heading">
        <div>
          <div className="portal-kicker">PRIVATE ADMIN AREA</div>
          <h1 className="portal-title">Visa enquiry inbox.</h1>
          <p className="portal-lead">
            Review new enquiries and record the next follow-up step. Keep
            personal information confidential.
          </p>
        </div>
        <button className="button button-outline" type="button" onClick={signOut}>
          Sign out
        </button>
      </div>
      {error && <p className="portal-error" role="alert">{error}</p>}

      <div className="visa-inbox-toolbar">
        <label>
          <span>Search enquiries</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Name, email, phone or requested service"
          />
        </label>
        <div className="visa-inbox-count">
          <strong>{inquiries.length}</strong>
          <span>total enquiries</span>
        </div>
      </div>

      {filteredInquiries.length === 0 ? (
        <p className="portal-empty-inline">
          {inquiries.length === 0
            ? "No enquiries yet. New consultation requests will appear here."
            : "No enquiries match your search."}
        </p>
      ) : (
        <div className="visa-inbox-list">
          {filteredInquiries.map((inquiry) => (
            <article className="visa-inquiry-card" key={inquiry.id}>
              <div className="visa-inquiry-top">
                <div>
                  <span className={`visa-status visa-status-${inquiry.status}`}>
                    {statusLabels[inquiry.status]}
                  </span>
                  <h2>{inquiry.name}</h2>
                  <p className="visa-inquiry-service">{inquiry.service}</p>
                </div>
                <label className="visa-status-control">
                  <span>Update status</span>
                  <select
                    value={inquiry.status}
                    disabled={busyId === inquiry.id}
                    onChange={(event) =>
                      updateStatus(inquiry, event.target.value as InquiryStatus)
                    }
                  >
                    {inquiryStatuses.map((status) => (
                      <option key={status} value={status}>
                        {statusLabels[status]}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="visa-inquiry-contact">
                <a href={`mailto:${inquiry.email}`}>{inquiry.email}</a>
                <a href={`tel:${inquiry.phone.replace(/[^\d+]/g, "")}`}>
                  {inquiry.phone}
                </a>
                <span>Received {formatReceivedAt(inquiry.createdAt)}</span>
              </div>
              {inquiry.message && (
                <p className="visa-inquiry-message">{inquiry.message}</p>
              )}
              <p className="visa-inquiry-consent">
                {inquiry.consentAt > 0
                  ? "Contact consent recorded"
                  : "Legacy enquiry — consent was not recorded"}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
