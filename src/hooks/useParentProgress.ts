import { useCallback, useEffect, useState } from 'react';
import type { JournalEntry, JournalMood, OptionQuality, UserProgressState } from '../types';

const STORAGE_KEY = 'khong_ai_hoan_hao_unicef_v1';

const DEFAULT_STATE: UserProgressState = {
  version: 1,
  completedLessonIds: [],
  earnedLessonStars: {},
  quizAnswersByLesson: {},
  scenarioResults: {},
  checkedSafetyIds: [],
  dailyHabitsByDate: {},
  journalEntries: [],
};

function loadState(): UserProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    return {
      version: 1,
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds
        : [],
      earnedLessonStars:
        parsed.earnedLessonStars && typeof parsed.earnedLessonStars === 'object'
          ? parsed.earnedLessonStars
          : {},
      quizAnswersByLesson:
        parsed.quizAnswersByLesson && typeof parsed.quizAnswersByLesson === 'object'
          ? parsed.quizAnswersByLesson
          : {},
      scenarioResults:
        parsed.scenarioResults && typeof parsed.scenarioResults === 'object'
          ? parsed.scenarioResults
          : {},
      checkedSafetyIds: Array.isArray(parsed.checkedSafetyIds)
        ? parsed.checkedSafetyIds
        : [],
      dailyHabitsByDate:
        parsed.dailyHabitsByDate && typeof parsed.dailyHabitsByDate === 'object'
          ? parsed.dailyHabitsByDate
          : {},
      journalEntries: Array.isArray(parsed.journalEntries)
        ? parsed.journalEntries
        : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function useParentProgress() {
  const [state, setState] = useState<UserProgressState>(loadState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or private browsing restrictions gracefully
    }
  }, [state]);

  const toggleLessonComplete = useCallback((lessonId: string) => {
    setState((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      return {
        ...prev,
        completedLessonIds: exists
          ? prev.completedLessonIds.filter((id) => id !== lessonId)
          : [...prev.completedLessonIds, lessonId],
      };
    });
  }, []);

  const earnLessonStars = useCallback(
    (
      lessonId: string,
      stars: number,
      totalQuizzes = 3,
      quizAnswers?: Record<string, string>
    ) => {
      setState((prev) => {
        const current = prev.earnedLessonStars[lessonId] ?? 0;
        const nextStars = Math.max(current, stars);
        const isAllCompleted = totalQuizzes > 0 && nextStars >= totalQuizzes;
        const completed =
          isAllCompleted && !prev.completedLessonIds.includes(lessonId)
            ? [...prev.completedLessonIds, lessonId]
            : prev.completedLessonIds;
        return {
          ...prev,
          earnedLessonStars: {
            ...prev.earnedLessonStars,
            [lessonId]: nextStars,
          },
          quizAnswersByLesson: quizAnswers
            ? {
                ...(prev.quizAnswersByLesson ?? {}),
                [lessonId]: quizAnswers,
              }
            : prev.quizAnswersByLesson,
          completedLessonIds: completed,
        };
      });
    },
    []
  );

  const recordScenarioResult = useCallback(
    (scenarioId: string, selectedOptionId: string, quality: OptionQuality) => {
      setState((prev) => ({
        ...prev,
        scenarioResults: {
          ...prev.scenarioResults,
          [scenarioId]: {
            selectedOptionId,
            quality,
            completedAt: Date.now(),
          },
        },
      }));
    },
    []
  );

  const toggleSafetyCheck = useCallback((itemId: string) => {
    setState((prev) => {
      const exists = prev.checkedSafetyIds.includes(itemId);
      return {
        ...prev,
        checkedSafetyIds: exists
          ? prev.checkedSafetyIds.filter((id) => id !== itemId)
          : [...prev.checkedSafetyIds, itemId],
      };
    });
  }, []);

  const resetSafetyChecks = useCallback(() => {
    setState((prev) => ({ ...prev, checkedSafetyIds: [] }));
  }, []);

  const toggleDailyHabit = useCallback((habitId: string, dateKey: string = getTodayKey()) => {
    setState((prev) => {
      const current = prev.dailyHabitsByDate[dateKey] ?? [];
      const exists = current.includes(habitId);
      const nextList = exists
        ? current.filter((id) => id !== habitId)
        : [...current, habitId];
      return {
        ...prev,
        dailyHabitsByDate: {
          ...prev.dailyHabitsByDate,
          [dateKey]: nextList,
        },
      };
    });
  }, []);

  const addJournalEntry = useCallback((mood: JournalMood, note: string) => {
    const trimmed = note.trim();
    if (!trimmed) return;
    const entry: JournalEntry = {
      id: `j-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      date: getTodayKey(),
      createdAt: Date.now(),
      mood,
      note: trimmed,
    };
    setState((prev) => ({
      ...prev,
      journalEntries: [entry, ...prev.journalEntries],
    }));
  }, []);

  const deleteJournalEntry = useCallback((entryId: string) => {
    setState((prev) => ({
      ...prev,
      journalEntries: prev.journalEntries.filter((e) => e.id !== entryId),
    }));
  }, []);

  const resetAllProgress = useCallback(() => {
    setState(DEFAULT_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  return {
    state,
    toggleLessonComplete,
    earnLessonStars,
    recordScenarioResult,
    toggleSafetyCheck,
    resetSafetyChecks,
    toggleDailyHabit,
    addJournalEntry,
    deleteJournalEntry,
    resetAllProgress,
  };
}
