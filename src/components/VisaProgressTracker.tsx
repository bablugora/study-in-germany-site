"use client";

import { useState } from "react";
import Link from "next/link";
import useBrowserProgress from "@/hooks/useBrowserProgress";

type StageStatus = "not-started" | "in-progress" | "done";

type StageProgress = {
  status: StageStatus;
  targetDate: string;
};

export type VisaTrackerRoute = {
  slug: string;
  title: string;
  stages: {
    id: string;
    title: string;
    description: string;
  }[];
  sourceLinks: { label: string; url: string }[];
};

const statusLabels: Record<StageStatus, string> = {
  "not-started": "Not started",
  "in-progress": "In progress",
  done: "Done",
};

function isStageProgress(value: unknown): value is StageProgress {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  if (!("status" in value) || !("targetDate" in value)) {
    return false;
  }

  return (
    (value.status === "not-started" ||
      value.status === "in-progress" ||
      value.status === "done") &&
    typeof value.targetDate === "string" &&
    (value.targetDate === "" || /^\d{4}-\d{2}-\d{2}$/.test(value.targetDate))
  );
}

function emptyStageProgress(): StageProgress {
  return { status: "not-started", targetDate: "" };
}

function RouteProgress({ route }: { route: VisaTrackerRoute }) {
  const { progress, hasError, storageMessage, save, clear } =
    useBrowserProgress<StageProgress>(
      `my-dream-guide:visa-tracker:v1:${route.slug}`,
      route.stages.map((stage) => stage.id),
      isStageProgress,
    );
  const doneCount = route.stages.filter(
    (stage) => (progress[stage.id] ?? emptyStageProgress()).status === "done",
  ).length;
  const inProgressCount = route.stages.filter(
    (stage) => (progress[stage.id] ?? emptyStageProgress()).status === "in-progress",
  ).length;
  const message = hasError
    ? "Browser storage is unavailable or saved data could not be read. Progress may not persist after you leave this page."
    : storageMessage;

  function updateStage(stageId: string, value: StageProgress) {
    save({ ...progress, [stageId]: value });
  }

  function resetProgress() {
    if (!window.confirm("Clear saved progress for this visa route?")) {
      return;
    }

    clear();
  }

  return (
    <div className="visa-tracker-route-content">
      <div className="visa-tracker-progress">
        <div>
          <strong>{doneCount} of {route.stages.length} stages complete</strong>
          <p>{inProgressCount} in progress · dates are your own planning targets</p>
        </div>
        <progress
          aria-label="Visa preparation stages completed"
          max={route.stages.length}
          value={doneCount}
        />
      </div>

      <div className="visa-tracker-actions">
        <button
          className="visa-checklist-button visa-checklist-button-primary"
          onClick={() => window.print()}
          type="button"
        >
          Print / Save as PDF
        </button>
        <button
          className="visa-checklist-button"
          onClick={resetProgress}
          type="button"
        >
          Reset this tracker
        </button>
      </div>

      <p className="visa-checklist-storage" role="status">{message}</p>

      <ol className="visa-tracker-stages">
        {route.stages.map((stage, index) => {
          const current = progress[stage.id] ?? emptyStageProgress();
          const status = current.status;
          const statusId = `${route.slug}-${stage.id}-status`;
          const dateId = `${route.slug}-${stage.id}-date`;

          return (
            <li
              className={`visa-tracker-stage visa-tracker-stage-${status}`}
              key={stage.id}
            >
              <span className="visa-tracker-stage-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="visa-tracker-stage-main">
                <h2>{stage.title}</h2>
                <p>{stage.description}</p>
                <div className="visa-tracker-stage-fields">
                  <label htmlFor={statusId}>
                    <span>Stage status</span>
                    <select
                      id={statusId}
                      onChange={(event) => {
                        const nextStatus = event.currentTarget.value;
                        if (
                          nextStatus === "not-started" ||
                          nextStatus === "in-progress" ||
                          nextStatus === "done"
                        ) {
                          updateStage(stage.id, {
                            ...current,
                            status: nextStatus,
                          });
                        }
                      }}
                      value={status}
                    >
                      <option value="not-started">Not started</option>
                      <option value="in-progress">In progress</option>
                      <option value="done">Done</option>
                    </select>
                  </label>
                  <label htmlFor={dateId}>
                    <span>Your target date (optional)</span>
                    <input
                      id={dateId}
                      onChange={(event) =>
                        updateStage(stage.id, {
                          ...current,
                          targetDate: event.currentTarget.value,
                        })
                      }
                      type="date"
                      value={current.targetDate}
                    />
                  </label>
                </div>
                <small className="visa-tracker-date-note">
                  Personal planning date only—not an appointment or decision estimate.
                </small>
                <span className="visa-tracker-print-status">
                  {statusLabels[status]}
                  {current.targetDate ? ` · Target: ${current.targetDate}` : ""}
                </span>
              </div>
            </li>
          );
        })}
      </ol>

      <section className="visa-checklist-sources">
        <h2>Official starting points</h2>
        <p>
          Check the current instructions from the responsible German mission
          before setting your personal plan.
        </p>
        <div className="visa-tracker-sources">
          {route.sourceLinks.map((source) => (
            <a href={source.url} key={source.url} rel="noreferrer" target="_blank">
              {source.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>

      <p className="visa-checklist-privacy">
        Stage statuses and target dates are stored only in this browser. No
        documents or personal notes are collected or uploaded.
      </p>
    </div>
  );
}

export default function VisaProgressTracker({
  routes,
}: {
  routes: VisaTrackerRoute[];
}) {
  const [selectedSlug, setSelectedSlug] = useState(routes[0].slug);
  const selectedRoute =
    routes.find((route) => route.slug === selectedSlug) ?? routes[0];

  return (
    <div className="visa-checklist-builder visa-progress-tracker">
      <div className="visa-checklist-route-picker">
        <label htmlFor="visa-tracker-route">Choose your visa route</label>
        <select
          id="visa-tracker-route"
          onChange={(event) => setSelectedSlug(event.currentTarget.value)}
          value={selectedRoute.slug}
        >
          {routes.map((route) => (
            <option key={route.slug} value={route.slug}>
              {route.title}
            </option>
          ))}
        </select>
        <p>
          Track preparation stages for this route. The order is a planning
          guide; confirm what applies to you with official sources.
        </p>
        <Link href="/visa-checklist">
          Need a document checklist instead? Open the checklist builder{" "}
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <h2 className="visa-checklist-selected-title">{selectedRoute.title} progress</h2>
      <RouteProgress key={selectedRoute.slug} route={selectedRoute} />
    </div>
  );
}
