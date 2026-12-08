import { useEffect, useState } from "react";
import api, { apiError } from "../../../services/api";

export interface Material {
  id: number;
  title: string;
  subject: string;
  class_level: 9 | 10;
}

export interface MindmapCard extends Material {
  mindmap_id: number;
  version: number;
  created_at: string;
}

export interface Bookmark extends MindmapCard {
  node_id: string;
  node_title: string;
}

export interface Dashboard {
  chapters_available: number;
  mind_maps_available: number;
  bookmarked_concepts: number;
  shared_pdfs_available: number;
  recent_mind_maps: MindmapCard[];
  top_bookmarked_topics: Bookmark[];
}

export interface Concept {
  id: string;
  title: string;
  summary: string;
  children: Concept[];
}

export interface Mindmap extends MindmapCard {
  tree: Concept;
}

export interface SearchResult extends Material {
  node_id: string | null;
  node_title: string | null;
  has_mindmap: boolean;
  is_pdf: boolean;
}

export function useStudentQuery<T>(path: string | null, revision = 0) {
  const [result, setResult] = useState<{ key: string; data?: T; error?: string }>();
  const key = JSON.stringify([path, revision]);

  useEffect(() => {
    if (path === null) return;
    const controller = new AbortController();
    api.get<T>(path, { signal: controller.signal }).then(
      ({ data }) => { if (!controller.signal.aborted) setResult({ key, data }); },
      (error: unknown) => {
        if (!controller.signal.aborted) {
          setResult({ key, error: apiError(error, "Could not load this page. Please try again.") });
        }
      },
    );
    return () => controller.abort();
  }, [key, path]);

  const current = result?.key === key ? result : undefined;
  return { data: current?.data, error: current?.error, loading: path !== null && !current };
}

export function mindmapLink(documentId: number, nodeId?: string | null) {
  const path = `/student/mind-maps/${documentId}`;
  return nodeId ? `${path}?node=${encodeURIComponent(nodeId)}` : path;
}
