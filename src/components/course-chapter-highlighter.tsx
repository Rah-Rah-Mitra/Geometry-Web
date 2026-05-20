"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

export function CourseChapterHighlighter() {
  const searchParams = useSearchParams();
  const chapter = searchParams.get("chapter");

  useEffect(() => {
    const highlighted = document.querySelectorAll("[data-chapter-highlight='true']");
    highlighted.forEach((element) => {
      element.removeAttribute("data-chapter-highlight");
    });

    if (!chapter) return;

    const candidates = document.querySelectorAll<HTMLElement>("[data-notebook-path]");
    const target = [...candidates].find((element) => element.dataset.notebookPath === chapter);
    if (!target) return;

    target.dataset.chapterHighlight = "true";
    target.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [chapter]);

  return null;
}
