"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

export type CourseStatus = "started" | "completed";

export interface CourseProgress {
  bookmarked?: boolean;
  status?: CourseStatus;
  updatedAt?: string;
}

export interface ProgressStore {
  version: 1;
  courses: Record<string, CourseProgress>;
}

const STORAGE_KEY = "geometry-web-progress-v1";
const CHANGE_EVENT = "geometry-progress-change";
const EMPTY_STORE: ProgressStore = { version: 1, courses: {} };

function normalizeStore(value: unknown): ProgressStore {
  if (!value || typeof value !== "object") return EMPTY_STORE;

  const input = value as Partial<ProgressStore>;
  if (!input.courses || typeof input.courses !== "object") return EMPTY_STORE;

  const courses: Record<string, CourseProgress> = {};
  for (const [slug, progress] of Object.entries(input.courses)) {
    if (!progress || typeof progress !== "object") continue;
    const candidate = progress as CourseProgress;
    const normalized: CourseProgress = {};

    if (candidate.bookmarked) normalized.bookmarked = true;
    if (candidate.status === "started" || candidate.status === "completed") {
      normalized.status = candidate.status;
    }
    if (candidate.updatedAt) normalized.updatedAt = candidate.updatedAt;

    if (normalized.bookmarked || normalized.status) {
      courses[slug] = normalized;
    }
  }

  return { version: 1, courses };
}

function readStore(): ProgressStore {
  if (typeof window === "undefined") return EMPTY_STORE;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? normalizeStore(JSON.parse(raw)) : EMPTY_STORE;
  } catch {
    return EMPTY_STORE;
  }
}

function persistStore(store: ProgressStore) {
  if (typeof window === "undefined") return;

  const normalized = normalizeStore(store);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function updateCourse(
  store: ProgressStore,
  slug: string,
  updater: (progress: CourseProgress) => CourseProgress,
): ProgressStore {
  const current = store.courses[slug] ?? {};
  const nextProgress = updater(current);
  const nextCourses = { ...store.courses };

  if (nextProgress.bookmarked || nextProgress.status) {
    nextCourses[slug] = { ...nextProgress, updatedAt: new Date().toISOString() };
  } else {
    delete nextCourses[slug];
  }

  return { version: 1, courses: nextCourses };
}

export function selectCourseProgress(store: ProgressStore, slug: string) {
  return store.courses[slug] ?? {};
}

export function useProgressStore() {
  const [store, setStore] = useState<ProgressStore>(EMPTY_STORE);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const sync = () => {
      setStore(readStore());
      setLoaded(true);
    };

    sync();
    window.addEventListener("storage", sync);
    window.addEventListener(CHANGE_EVENT, sync);

    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(CHANGE_EVENT, sync);
    };
  }, []);

  const write = useCallback((updater: (store: ProgressStore) => ProgressStore) => {
    const next = updater(readStore());
    persistStore(next);
    setStore(next);
  }, []);

  const setBookmarked = useCallback(
    (slug: string, bookmarked: boolean) => {
      write((current) =>
        updateCourse(current, slug, (progress) => ({
          ...progress,
          bookmarked: bookmarked || undefined,
        })),
      );
    },
    [write],
  );

  const setStatus = useCallback(
    (slug: string, status?: CourseStatus) => {
      write((current) =>
        updateCourse(current, slug, (progress) => ({
          ...progress,
          status,
        })),
      );
    },
    [write],
  );

  const clearCourse = useCallback(
    (slug: string) => {
      write((current) => {
        const nextCourses = { ...current.courses };
        delete nextCourses[slug];
        return { version: 1, courses: nextCourses };
      });
    },
    [write],
  );

  const counts = useMemo(() => {
    const values = Object.values(store.courses);
    return {
      bookmarked: values.filter((progress) => progress.bookmarked).length,
      started: values.filter((progress) => progress.status === "started").length,
      completed: values.filter((progress) => progress.status === "completed").length,
    };
  }, [store]);

  return {
    store,
    loaded,
    counts,
    setBookmarked,
    setStatus,
    clearCourse,
  };
}
