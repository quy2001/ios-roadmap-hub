import { useState, useEffect, useCallback } from 'react';
import type { LearningProgressState, TopicStatus } from '../types/roadmap';

const STORAGE_KEY = 'ios_roadmap_hub_progress_v1';

const DEFAULT_STATE: LearningProgressState = {
  statuses: {},
  quizScores: {},
  solvedBugHunts: {},
  checkedLabSteps: {},
  notes: {},
  theme: 'dark',
  showFlutterBridge: true,
};

function loadInitialState(): LearningProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<LearningProgressState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      statuses: parsed.statuses ?? {},
      quizScores: parsed.quizScores ?? {},
      solvedBugHunts: parsed.solvedBugHunts ?? {},
      checkedLabSteps: parsed.checkedLabSteps ?? {},
      notes: parsed.notes ?? {},
    };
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
      notes: { ...prev.notes, [topicId]: note },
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
    try {
      const parsed = JSON.parse(jsonString) as Partial<LearningProgressState>;
      if (!parsed || typeof parsed !== 'object') return false;
      setProgress({
        ...DEFAULT_STATE,
        ...parsed,
        statuses: parsed.statuses ?? {},
        quizScores: parsed.quizScores ?? {},
        solvedBugHunts: parsed.solvedBugHunts ?? {},
        checkedLabSteps: parsed.checkedLabSteps ?? {},
        notes: parsed.notes ?? {},
      });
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
