import { useState, useEffect, useCallback } from 'react';
import type { LearningProgressState, TopicStatus } from '../types/roadmap';

const STORAGE_KEY = 'ios_roadmap_hub_progress_v1';
const MAX_IMPORT_BYTES = 2_000_000;
const MAX_NOTE_LENGTH = 50_000;
const VALID_STATUSES = new Set<TopicStatus>(['not_started', 'in_progress', 'completed']);

const DEFAULT_STATE: LearningProgressState = {
  statuses: {},
  quizScores: {},
  solvedBugHunts: {},
  checkedLabSteps: {},
  notes: {},
  theme: 'dark',
  showFlutterBridge: true,
};

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isSafeKey(key: string): boolean {
  return key !== '__proto__' && key !== 'constructor' && key !== 'prototype';
}

/**
 * Validates and sanitizes untrusted progress JSON from localStorage or file import.
 * Returns null if the top-level payload is not a plain object.
 */
export function sanitizeProgressState(raw: unknown): LearningProgressState | null {
  if (!isPlainObject(raw)) return null;

  const statuses: Record<string, TopicStatus> = {};
  if (isPlainObject(raw.statuses)) {
    for (const [k, v] of Object.entries(raw.statuses)) {
      if (isSafeKey(k) && typeof v === 'string' && VALID_STATUSES.has(v as TopicStatus)) {
        statuses[k] = v as TopicStatus;
      }
    }
  }

  const quizScores: Record<string, { score: number; total: number }> = {};
  if (isPlainObject(raw.quizScores)) {
    for (const [k, v] of Object.entries(raw.quizScores)) {
      if (
        isSafeKey(k) &&
        isPlainObject(v) &&
        typeof v.score === 'number' &&
        typeof v.total === 'number' &&
        Number.isFinite(v.score) &&
        Number.isFinite(v.total) &&
        v.total > 0 &&
        v.score >= 0 &&
        v.score <= v.total
      ) {
        quizScores[k] = { score: Math.trunc(v.score), total: Math.trunc(v.total) };
      }
    }
  }

  const solvedBugHunts: Record<string, boolean> = {};
  if (isPlainObject(raw.solvedBugHunts)) {
    for (const [k, v] of Object.entries(raw.solvedBugHunts)) {
      if (isSafeKey(k) && typeof v === 'boolean') {
        solvedBugHunts[k] = v;
      }
    }
  }

  const checkedLabSteps: Record<string, Record<number, boolean>> = {};
  if (isPlainObject(raw.checkedLabSteps)) {
    for (const [topicKey, stepMap] of Object.entries(raw.checkedLabSteps)) {
      if (!isSafeKey(topicKey) || !isPlainObject(stepMap)) continue;
      const cleanSteps: Record<number, boolean> = {};
      for (const [stepKey, done] of Object.entries(stepMap)) {
        const idx = Number(stepKey);
        if (Number.isInteger(idx) && idx >= 0 && typeof done === 'boolean') {
          cleanSteps[idx] = done;
        }
      }
      checkedLabSteps[topicKey] = cleanSteps;
    }
  }

  const notes: Record<string, string> = {};
  if (isPlainObject(raw.notes)) {
    for (const [k, v] of Object.entries(raw.notes)) {
      if (isSafeKey(k) && typeof v === 'string') {
        notes[k] = v.slice(0, MAX_NOTE_LENGTH);
      }
    }
  }

  return {
    statuses,
    quizScores,
    solvedBugHunts,
    checkedLabSteps,
    notes,
    theme: raw.theme === 'light' ? 'light' : 'dark',
    showFlutterBridge: typeof raw.showFlutterBridge === 'boolean' ? raw.showFlutterBridge : true,
  };
}

function loadInitialState(): LearningProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed: unknown = JSON.parse(raw);
    return sanitizeProgressState(parsed) ?? DEFAULT_STATE;
  } catch {
    return DEFAULT_STATE;
  }
}

export function useLearningProgress() {
  const [progress, setProgress] = useState<LearningProgressState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors in restricted browsers
    }
  }, [progress]);

  useEffect(() => {
    const root = document.documentElement;
    if (progress.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.theme]);

  const setTopicStatus = useCallback((topicId: string, status: TopicStatus) => {
    setProgress((prev) => ({
      ...prev,
      statuses: { ...prev.statuses, [topicId]: status },
    }));
  }, []);

  const recordQuizScore = useCallback((topicId: string, score: number, total: number) => {
    setProgress((prev) => ({
      ...prev,
      quizScores: { ...prev.quizScores, [topicId]: { score, total } },
    }));
  }, []);

  const markBugHuntSolved = useCallback((topicId: string) => {
    setProgress((prev) => ({
      ...prev,
      solvedBugHunts: { ...prev.solvedBugHunts, [topicId]: true },
    }));
  }, []);

  const toggleLabStep = useCallback((topicId: string, stepIndex: number) => {
    setProgress((prev) => {
      const current = prev.checkedLabSteps[topicId] ?? {};
      return {
        ...prev,
        checkedLabSteps: {
          ...prev.checkedLabSteps,
          [topicId]: {
            ...current,
            [stepIndex]: !current[stepIndex],
          },
        },
      };
    });
  }, []);

  const updateNote = useCallback((topicId: string, note: string) => {
    setProgress((prev) => ({
      ...prev,
      notes: { ...prev.notes, [topicId]: note.slice(0, MAX_NOTE_LENGTH) },
    }));
  }, []);

  const toggleTheme = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const toggleFlutterBridge = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      showFlutterBridge: !prev.showFlutterBridge,
    }));
  }, []);

  const exportProgress = useCallback(() => {
    return JSON.stringify(progress, null, 2);
  }, [progress]);

  const importProgress = useCallback((jsonString: string): boolean => {
    if (jsonString.length > MAX_IMPORT_BYTES) return false;
    try {
      const parsed: unknown = JSON.parse(jsonString);
      const clean = sanitizeProgressState(parsed);
      if (!clean) return false;
      setProgress(clean);
      return true;
    } catch {
      return false;
    }
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_STATE);
  }, []);

  return {
    progress,
    setTopicStatus,
    recordQuizScore,
    markBugHuntSolved,
    toggleLabStep,
    updateNote,
    toggleTheme,
    toggleFlutterBridge,
    exportProgress,
    importProgress,
    resetProgress,
  };
}
