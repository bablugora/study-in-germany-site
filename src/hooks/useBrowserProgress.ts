"use client";

import { useCallback, useState, useSyncExternalStore } from "react";

const unavailableSnapshot = "__my_dream_guide_storage_unavailable__";
const memorySnapshots = new Map<string, string | null>();
const storageSubscribers = new Map<string, Set<() => void>>();
const emptyServerSnapshot = () => null;

function getSnapshot(storageKey: string) {
  if (memorySnapshots.has(storageKey)) {
    return memorySnapshots.get(storageKey) ?? null;
  }

  try {
    return window.localStorage.getItem(storageKey);
  } catch {
    return unavailableSnapshot;
  }
}

function subscribe(storageKey: string, listener: () => void) {
  const subscribers = storageSubscribers.get(storageKey) ?? new Set();
  subscribers.add(listener);
  storageSubscribers.set(storageKey, subscribers);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === storageKey || event.key === null) {
      listener();
    }
  };
  window.addEventListener("storage", handleStorage);

  return () => {
    subscribers.delete(listener);
    window.removeEventListener("storage", handleStorage);
    if (subscribers.size === 0) {
      storageSubscribers.delete(storageKey);
    }
  };
}

function notifySubscribers(storageKey: string) {
  storageSubscribers.get(storageKey)?.forEach((listener) => listener());
}

function writeSnapshot(storageKey: string, progress: Record<string, unknown>) {
  const serialized = JSON.stringify(progress);
  try {
    window.localStorage.setItem(storageKey, serialized);
    memorySnapshots.delete(storageKey);
    notifySubscribers(storageKey);
    return true;
  } catch {
    memorySnapshots.set(storageKey, serialized);
    notifySubscribers(storageKey);
    return false;
  }
}

function removeSnapshot(storageKey: string) {
  try {
    window.localStorage.removeItem(storageKey);
    memorySnapshots.delete(storageKey);
    notifySubscribers(storageKey);
    return true;
  } catch {
    memorySnapshots.set(storageKey, null);
    notifySubscribers(storageKey);
    return false;
  }
}

function parseSnapshot<T>(
  snapshot: string | null,
  validIds: readonly string[],
  isValidValue: (value: unknown) => value is T,
): { progress: Record<string, T>; hasError: boolean } {
  if (snapshot === unavailableSnapshot) {
    return { progress: {}, hasError: true };
  }
  if (snapshot === null) {
    return { progress: {}, hasError: false };
  }

  try {
    const parsed: unknown = JSON.parse(snapshot);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return { progress: {}, hasError: true };
    }

    const progress: Record<string, T> = {};
    for (const [id, value] of Object.entries(parsed)) {
      if (validIds.includes(id) && isValidValue(value)) {
        progress[id] = value;
      }
    }
    return { progress, hasError: false };
  } catch {
    return { progress: {}, hasError: true };
  }
}

export default function useBrowserProgress<T>(
  storageKey: string,
  validIds: readonly string[],
  isValidValue: (value: unknown) => value is T,
) {
  const subscribeToKey = useCallback(
    (listener: () => void) => subscribe(storageKey, listener),
    [storageKey],
  );
  const getSnapshotForKey = useCallback(
    () => getSnapshot(storageKey),
    [storageKey],
  );
  const snapshot = useSyncExternalStore(
    subscribeToKey,
    getSnapshotForKey,
    emptyServerSnapshot,
  );
  const stored = parseSnapshot(snapshot, validIds, isValidValue);
  const [storageNotice, setStorageNotice] = useState<string | null>(null);

  const save = useCallback(
    (progress: Record<string, T>) => {
      if (writeSnapshot(storageKey, progress)) {
        setStorageNotice(null);
      } else {
        setStorageNotice(
          "Browser storage is unavailable. Your changes will last only while this page stays open.",
        );
      }
    },
    [storageKey],
  );

  const clear = useCallback(() => {
    if (removeSnapshot(storageKey)) {
      setStorageNotice("Progress cleared.");
    } else {
      setStorageNotice(
        "Progress was cleared on this page, but browser storage could not be updated.",
      );
    }
  }, [storageKey]);

  return {
    progress: stored.progress,
    hasError: stored.hasError,
    storageMessage:
      storageNotice ??
      (stored.hasError
        ? "Browser storage is unavailable or saved data could not be read. Progress may not persist after you leave this page."
        : "Progress is saved on this browser only."),
    save,
    clear,
  };
}
