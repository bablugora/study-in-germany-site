"use client";

import { useState } from "react";
import {
  type VisaChecklist,
  visaChecklists,
} from "@/lib/visa-checklists";
import useBrowserProgress from "@/hooks/useBrowserProgress";

type ChecklistStatus = "verify" | "todo" | "ready";

const statusLabels: Record<ChecklistStatus, string> = {
  verify: "Verify",
  todo: "To do",
  ready: "Ready",
};

const storageKeyFor = (slug: string) =>
  `my-dream-guide:visa-checklist:v1:${slug}`;

function isStatus(value: unknown): value is ChecklistStatus {
  return value === "verify" || value === "todo" || value === "ready";
}

function RouteChecklist({ checklist }: { checklist: VisaChecklist }) {
  const checklistItems = checklist.groups.flatMap((group) => group.items);
  const { progress, hasError, storageMessage, save, clear } =
    useBrowserProgress<ChecklistStatus>(
      storageKeyFor(checklist.slug),
      checklistItems.map((item) => item.id),
      isStatus,
    );
  const itemCount = checklistItems.length;
  const readyCount = checklistItems.filter(
    (item) => progress[item.id] === "ready",
  ).length;
  const todoCount = checklistItems.filter(
    (item) => progress[item.id] === "todo",
  ).length;
  const verifyCount = itemCount - readyCount - todoCount;

  function updateStatus(itemId: string, status: ChecklistStatus) {
    save({ ...progress, [itemId]: status });
  }

  function resetProgress() {
    if (!window.confirm("Clear saved progress for this visa checklist?")) {
      return;
    }

    clear();
  }

  const visibleStorageMessage =
    hasError
      ? "Browser storage is unavailable or saved data could not be read. Progress may not persist after you leave this page."
      : storageMessage;

  return (
    <div className="visa-checklist-content">
      <div className="visa-checklist-progress">
        <div>
          <strong>{readyCount} of {itemCount} marked ready</strong>
          <p>
            {todoCount} to do · {verifyCount} to verify against your official checklist
          </p>
        </div>
        <progress
          aria-label="Checklist items marked ready"
          max={itemCount}
          value={readyCount}
        />
      </div>

      <div className="visa-checklist-actions">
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
          Reset this checklist
        </button>
      </div>

      {visibleStorageMessage && (
        <p className="visa-checklist-storage" role="status">
          {visibleStorageMessage}
        </p>
      )}

      <div className="visa-checklist-groups">
        {checklist.groups.map((group) => (
          <section className="visa-checklist-group" key={group.title}>
            <h2>{group.title}</h2>
            <ul>
              {group.items.map((item) => {
                const status = progress[item.id] ?? "verify";
                return (
                  <li
                    className={`visa-checklist-item visa-checklist-item-${status}`}
                    key={item.id}
                  >
                    <span className="visa-checklist-item-marker" aria-hidden="true">
                      {status === "ready" ? "✓" : status === "todo" ? "!" : "?"}
                    </span>
                    <span className="visa-checklist-item-title">{item.title}</span>
                    <label className="visa-checklist-select-label">
                      <span className="visually-hidden">
                        Status for: {item.title}
                      </span>
                      <select
                        onChange={(event) => {
                          const nextStatus = event.currentTarget.value;
                          if (isStatus(nextStatus)) {
                            updateStatus(item.id, nextStatus);
                          }
                        }}
                        value={status}
                      >
                        <option value="verify">Verify</option>
                        <option value="todo">To do</option>
                        <option value="ready">Ready</option>
                      </select>
                    </label>
                    <span className="visa-checklist-print-status">
                      {statusLabels[status]}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      <section className="visa-checklist-sources">
        <h2>Official starting point for {checklist.title}</h2>
        <p>
          Use this source to find the current route information, then follow
          the checklist published by the German mission responsible for your
          application.
        </p>
        {checklist.sourceLinks.map((source) => (
          <a
            href={source.url}
            key={source.url}
            rel="noreferrer"
            target="_blank"
          >
            {source.label} <span aria-hidden="true">↗</span>
          </a>
        ))}
      </section>

      <p className="visa-checklist-privacy">
        Your checklist statuses are stored only in this browser. Do not upload
        documents or enter passport numbers or other sensitive personal details.
      </p>
    </div>
  );
}

export default function VisaChecklistBuilder() {
  const [selectedSlug, setSelectedSlug] = useState(visaChecklists[0].slug);
  const selectedChecklist =
    visaChecklists.find((checklist) => checklist.slug === selectedSlug) ??
    visaChecklists[0];

  return (
    <div className="visa-checklist-builder">
      <div className="visa-checklist-route-picker">
        <label htmlFor="visa-checklist-route">Choose your visa route</label>
        <select
          id="visa-checklist-route"
          onChange={(event) => setSelectedSlug(event.target.value)}
          value={selectedChecklist.slug}
        >
          {visaChecklists.map((checklist) => (
            <option key={checklist.slug} value={checklist.slug}>
              {checklist.title}
            </option>
          ))}
        </select>
        <p>{selectedChecklist.summary}</p>
      </div>

      <h2 className="visa-checklist-selected-title">{selectedChecklist.title} checklist</h2>
      <RouteChecklist checklist={selectedChecklist} key={selectedChecklist.slug} />
    </div>
  );
}
