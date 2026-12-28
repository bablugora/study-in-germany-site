"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Course } from "@/lib/db";

const fields = [
  "Engineering & technology",
  "Business & management",
  "Data & natural sciences",
];

export default function CourseExplorer() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [query, setQuery] = useState("");
  const [field, setField] = useState("");
  const [language, setLanguage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [savingId, setSavingId] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (field) params.set("field", field);
    if (language) params.set("language", language);

    fetch(`/api/courses?${params.toString()}`, { signal: controller.signal })
      .then(async (response) => {
        const result = (await response.json()) as {
          courses?: Course[];
          error?: string;
        };
        if (!response.ok) {
          throw new Error(result.error ?? "Could not load courses.");
        }
        setCourses(result.courses ?? []);
      })
      .catch((cause: unknown) => {
        if (!controller.signal.aborted) {
          setError(
            cause instanceof Error ? cause.message : "Could not load courses.",
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [field, language, query]);

  async function saveCourse(courseId: string) {
    setSavingId(courseId);
    setNotice("");
    try {
      const response = await fetch("/api/shortlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId }),
      });
      const result = (await response.json()) as { error?: string };
      if (response.status === 401) {
        setNotice("Sign in first to save courses to your shortlist.");
      } else if (!response.ok) {
        setNotice(result.error ?? "Could not save this course.");
      } else {
        setNotice("Course saved to your shortlist.");
      }
    } catch {
      setNotice("Could not reach the server. Please try again.");
    } finally {
      setSavingId("");
    }
  }

  return (
    <section className="portal-content">
      <div className="portal-kicker">COURSE EXPLORER · SAMPLE LISTINGS</div>
      <h1 className="portal-title">Find a direction that fits.</h1>
      <p className="portal-lead">
        Search the demo catalog by subject, program or university. These
        examples are placeholders, not real university listings.
      </p>

      <div className="course-filters">
        <label>
          <span>Search</span>
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setLoading(true);
              setError("");
              setQuery(event.target.value);
            }}
            placeholder="Try data science or engineering"
          />
        </label>
        <label>
          <span>Study field</span>
          <select
            value={field}
            onChange={(event) => {
              setLoading(true);
              setError("");
              setField(event.target.value);
            }}
          >
            <option value="">All fields</option>
            {fields.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Language</span>
          <select
            value={language}
            onChange={(event) => {
              setLoading(true);
              setError("");
              setLanguage(event.target.value);
            }}
          >
            <option value="">All languages</option>
            <option value="English">English</option>
            <option value="German">German</option>
          </select>
        </label>
      </div>

      {notice && (
        <p className="portal-notice" role="status">
          {notice}{" "}
          {notice.startsWith("Sign in") && <Link href="/account">Go to sign in</Link>}
        </p>
      )}
      {error && <p className="portal-error" role="alert">{error}</p>}
      {loading && <p className="portal-message">Loading courses…</p>}
      {!loading && !error && courses.length === 0 && (
        <p className="portal-message">No courses match those filters.</p>
      )}

      <div className="course-grid">
        {courses.map((course) => (
          <article className="course-card" key={course.id}>
            <div className="course-card-top">
              <span className="course-chip">{course.field}</span>
              {course.isDemo && <span className="demo-chip">DEMO</span>}
            </div>
            <h2>{course.title}</h2>
            <p className="course-university">{course.university}</p>
            <div className="course-meta">
              <span>{course.city}</span>
              <span>{course.language}</span>
              <span>{course.durationMonths} months</span>
            </div>
            <p className="course-tuition">{course.tuitionNote}</p>
            <div className="course-actions">
              <Link className="button button-dark" href={`/courses/${course.id}`}>
                View details <span aria-hidden="true">→</span>
              </Link>
              <button
                className="button button-outline"
                type="button"
                onClick={() => saveCourse(course.id)}
                disabled={savingId === course.id}
              >
                {savingId === course.id ? "Saving…" : "Save"}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
