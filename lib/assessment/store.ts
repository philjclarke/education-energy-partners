"use client";

import { useSyncExternalStore } from "react";
import { EMPTY_STATE, type AssessmentState } from "./types";

/**
 * The assessment's answers, kept in the browser tab's sessionStorage only.
 * Nothing is saved on a server and the answers disappear when the tab closes.
 */

const KEY = "eep-assessment-v1";
let cache: AssessmentState | undefined;
const listeners = new Set<() => void>();

function read(): AssessmentState {
  if (cache) return cache;
  try {
    const raw = window.sessionStorage.getItem(KEY);
    cache = raw ? { ...EMPTY_STATE, ...(JSON.parse(raw) as Partial<AssessmentState>) } : EMPTY_STATE;
  } catch {
    cache = EMPTY_STATE;
  }
  return cache;
}

function write(next: AssessmentState) {
  cache = next;
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage blocked or full: answers still work for this page view.
  }
  listeners.forEach((l) => l());
}

export function updateAssessment(patch: Partial<AssessmentState>) {
  write({ ...read(), ...patch });
}

export function resetAssessment() {
  try {
    window.sessionStorage.removeItem(KEY);
  } catch {
    // ignore
  }
  cache = EMPTY_STATE;
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const noop = () => () => {};

/** Current answers. Server render and first client render see the empty state. */
export function useAssessment(): AssessmentState {
  return useSyncExternalStore(subscribe, read, () => EMPTY_STATE);
}

/** False on the server and during hydration, true once the browser's saved answers are readable. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}
