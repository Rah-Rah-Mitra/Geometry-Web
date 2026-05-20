import { readFileSync } from "node:fs";
import path from "node:path";
import { cache } from "react";

import catalogJson from "@/data/generated/catalog.json";
import mindmapJson from "@/data/generated/mindmap.json";
import roadmapJson from "@/data/generated/roadmap.json";
import runtimeProfilesJson from "@/data/generated/runtime-profiles.json";
import tracksJson from "@/data/generated/tracks.json";
import type { CatalogData, CourseDetail, MindmapData, RoadmapData, RuntimeProfile, TrackSummary } from "@/types/data";

const catalog = catalogJson as CatalogData;
const roadmap = roadmapJson as RoadmapData;
const mindmap = mindmapJson as MindmapData;
const tracks = tracksJson as TrackSummary[];
const runtimeProfiles = runtimeProfilesJson as RuntimeProfile[];
const generatedCoursesRoot = path.join(process.cwd(), "src", "data", "generated", "courses");

export function getCatalog() {
  return catalog;
}

export function getCourseSummaries() {
  return catalog.courses;
}

export function getCourseSlugs() {
  return catalog.courses.map((course) => course.slug);
}

export function getTracks() {
  return tracks;
}

export function getTrackBySlug(slug: string) {
  return tracks.find((track) => track.slug === slug) ?? null;
}

export function getCoursesByTrack(slug: string) {
  return catalog.courses.filter((course) => course.track === slug);
}

export function getRuntimeProfiles() {
  return runtimeProfiles;
}

export function getRoadmap() {
  return roadmap;
}

export function getMindmap() {
  return mindmap;
}

export const getCourseDetail = cache((slug: string): CourseDetail | null => {
  if (!catalog.courses.some((course) => course.slug === slug)) {
    return null;
  }

  const filePath = path.join(generatedCoursesRoot, `${slug}.json`);
  const raw = readFileSync(filePath, "utf8");
  return JSON.parse(raw) as CourseDetail;
});
