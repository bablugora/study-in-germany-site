"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type {
  ApplicationRecord,
  ApplicationStatus,
  Course,
  PublicUser,
} from "@/lib/db";

const statuses: ApplicationStatus[] = [
  "researching",
  "preparing",
  "applied",
  "decision",
];

export default function DashboardPanel() {
  const router = useRouter();
  const [user, setUser] = useState<PublicUser | null>(null);
  const [shortlist, setShortlist] = useState<Course[]>([]);
  const [applications, setApplications] = useState<ApplicationRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const accountResponse = await fetch("/api/auth/me");
        const account = (await accountResponse.json()) as { user: PublicUser | null };
        if (!account.user) {
          if (active) {
            setUser(null);
            setLoading(false);
          }
          return;
        }

        const [shortlistResponse, applicationsResponse] = await Promise.all([
          fetch("/api/shortlist"),
          fetch("/api/applications"),
        ]);
        const shortlistResult = (await shortlistResponse.json()) as {
          courses?: Course[];
          error?: string;
        };
        const applicationsResult = (await applicationsResponse.json()) as {
          applications?: ApplicationRecord[];
          error?: string;
        };
        if (!shortlistResponse.ok || !applicationsResponse.ok) {
          throw new Error(
            shortlistResult.error ??
              applicationsResult.error ??
              "Could not load your plan.",
          );
        }
        if (active) {
          setUser(account.user);
          setShortlist(shortlistResult.courses ?? []);
          setApplications(applicationsResult.applications ?? []);
        }
      } catch (cause) {
        if (active) {
          setError(cause instanceof Error ? cause.message : "Could not load your plan.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void load();
    return () => { active = false; };
  }, []);

  async function removeCourse(courseId: string) {
    setBusyId(courseId);
    setError("");
    try {
      const response = await fetch(
        `/api/shortlist?courseId=${encodeURIComponent(courseId)}`,
        { method: "DELETE" },
      );
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error ?? "Could not remove course.");
      setShortlist((current) => current.filter((course) => course.id !== courseId));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not remove course.");
    } finally {
      setBusyId("");
    }
  }

  async function updateApplication(
    application: ApplicationRecord,
    status: ApplicationStatus,
  ) {
    setBusyId(application.id);
    setError("");
    try {
      const response = await fetch(`/api/applications/${application.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, note: application.note }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error ?? "Could not update status.");
      setApplications((current) =>
        current.map((item) =>
          item.id === application.id ? { ...item, status } : item,
        ),
      );
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not update status.");
    } finally {
      setBusyId("");
    }
  }

  async function removeApplication(id: string) {
    setBusyId(id);
    setError("");
    try {
      const response = await fetch(`/api/applications/${id}`, { method: "DELETE" });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error ?? "Could not remove application.");
      setApplications((current) => current.filter((item) => item.id !== id));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not remove application.");
    } finally {
      setBusyId("");
    }
  }

  async function signOut() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  if (loading) {
    return <p className="portal-message">Loading your study plan…</p>;
  }

  if (!user) {
    return (
      <section className="portal-empty">
        <div className="portal-kicker">YOUR STUDY PLAN</div>
        <h1 className="portal-title">Sign in to see your plan.</h1>
        <p className="portal-lead">
          Create an account to save courses and track application steps.
        </p>
        <Link className="button button-dark" href="/account">Sign in or create account</Link>
      </section>
    );
  }

  return (
    <section className="portal-content">
      <div className="dashboard-heading">
        <div>
          <div className="portal-kicker">YOUR PERSONAL SPACE</div>
          <h1 className="portal-title">Hi, {user.name}.</h1>
          <p className="portal-lead">Keep your saved programs and next steps in one place.</p>
        </div>
        <div className="dashboard-actions">
          {user.role === "admin" && (
            <Link className="button button-outline" href="/admin">Admin</Link>
          )}
          <button className="button button-outline" type="button" onClick={signOut}>
            Sign out
          </button>
        </div>
      </div>

      {error && <p className="portal-error" role="alert">{error}</p>}

      <section className="dashboard-section">
        <div className="dashboard-section-heading">
          <div>
            <h2>Saved courses</h2>
            <p>{shortlist.length} saved</p>
          </div>
          <Link className="text-link" href="/courses">Find more courses →</Link>
        </div>
        {shortlist.length === 0 ? (
          <p className="portal-empty-inline">
            Your shortlist is empty. Browse the sample catalog to save a program.
          </p>
        ) : (
          <div className="dashboard-course-list">
            {shortlist.map((course) => (
              <article className="dashboard-course" key={course.id}>
                <div>
                  {course.isDemo && <span className="demo-chip">DEMO</span>}
                  <h3><Link href={`/courses/${course.id}`}>{course.title}</Link></h3>
                  <p>{course.university} · {course.city}</p>
                </div>
                <div className="dashboard-row-actions">
                  <button
                    className="button button-outline"
                    type="button"
                    disabled={busyId === course.id}
                    onClick={() => removeCourse(course.id)}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="dashboard-section">
        <div className="dashboard-section-heading">
          <div>
            <h2>Application tracker</h2>
            <p>{applications.length} programs tracked</p>
          </div>
        </div>
        {applications.length === 0 ? (
          <p className="portal-empty-inline">
            No applications yet. Open a course and choose “Track application.”
          </p>
        ) : (
          <div className="dashboard-course-list">
            {applications.map((application) => (
              <article className="dashboard-course" key={application.id}>
                <div>
                  {application.course.isDemo && <span className="demo-chip">DEMO</span>}
                  <h3>
                    <Link href={`/courses/${application.course.id}`}>
                      {application.course.title}
                    </Link>
                  </h3>
                  <p>{application.course.university} · {application.course.city}</p>
                </div>
                <div className="dashboard-row-actions">
                  <label className="status-select">
                    <span>Status</span>
                    <select
                      value={application.status}
                      disabled={busyId === application.id}
                      onChange={(event) =>
                        updateApplication(
                          application,
                          event.target.value as ApplicationStatus,
                        )
                      }
                    >
                      {statuses.map((status) => (
                        <option key={status} value={status}>
                          {status[0].toUpperCase() + status.slice(1)}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button
                    className="button button-outline"
                    type="button"
                    disabled={busyId === application.id}
                    onClick={() => removeApplication(application.id)}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </section>
  );
}
