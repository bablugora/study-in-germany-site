"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Course } from "@/lib/db";

export default function CourseDetails({ courseId }: { courseId: string }) {
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/courses/${encodeURIComponent(courseId)}`, {
      signal: controller.signal,
    })
      .then(async (response) => {
        const result = (await response.json()) as {
          course?: Course;
          error?: string;
        };
        if (!response.ok) {
          throw new Error(result.error ?? "Could not load this course.");
        }
        setCourse(result.course ?? null);
      })
      .catch((cause: unknown) => {
        if (!controller.signal.aborted) {
          setError(
            cause instanceof Error ? cause.message : "Could not load this course.",
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [courseId]);

  async function submitAction(path: string, successMessage: string) {
    setNotice("");
    try {
      const response = await fetch(path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId }),
      });
      const result = (await response.json()) as { error?: string };
      if (response.status === 401) {
        setNotice("Sign in first to save or track this course.");
      } else if (!response.ok) {
        setNotice(result.error ?? "The request could not be completed.");
      } else {
        setNotice(successMessage);
      }
    } catch {
      setNotice("Could not reach the server. Please try again.");
    }
  }

  if (loading) {
    return <p className="portal-message">Loading course details…</p>;
  }
  if (error || !course) {
    return <p className="portal-error" role="alert">{error || "Course not found."}</p>;
  }

  return (
    <article className="course-detail-card">
      <Link className="back-link" href="/courses">← Back to courses</Link>
      <div className="course-card-top">
        <span className="course-chip">{course.field}</span>
        {course.isDemo && <span className="demo-chip">DEMO LISTING</span>}
      </div>
      <h1 className="portal-title">{course.title}</h1>
      <p className="portal-lead">{course.university} · {course.city}</p>
      <dl className="course-detail-grid">
        <div><dt>Degree level</dt><dd>{course.degreeLevel}</dd></div>
        <div><dt>Teaching language</dt><dd>{course.language}</dd></div>
        <div><dt>Typical duration</dt><dd>{course.durationMonths} months (sample)</dd></div>
        <div><dt>Tuition information</dt><dd>{course.tuitionNote}</dd></div>
      </dl>
      <p className="detail-disclaimer">
        {course.isDemo
          ? "This is fictional sample data for testing the website. It is not a real program."
          : "Program information can change. Verify every detail on the official university page."}
      </p>
      {notice && (
        <p className="portal-notice" role="status">
          {notice}{" "}
          {notice.startsWith("Sign in") && <Link href="/account">Go to sign in</Link>}
        </p>
      )}
      <div className="course-actions">
        <button
          className="button button-dark"
          type="button"
          onClick={() =>
            submitAction("/api/shortlist", "Course saved to your shortlist.")
          }
        >
          Save to shortlist
        </button>
        <button
          className="button button-outline"
          type="button"
          onClick={() =>
            submitAction(
              "/api/applications",
              "Course added to your application tracker.",
            )
          }
        >
          Track application
        </button>
        {course.sourceUrl && (
          <a
            className="button button-outline"
            href={course.sourceUrl}
            target="_blank"
            rel="noreferrer"
          >
            Official source ↗
          </a>
        )}
      </div>
    </article>
  );
}
