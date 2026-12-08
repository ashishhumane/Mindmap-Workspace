import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api, { apiError } from "../../../services/api";
import StudentContentFrame from "../components/StudentContentFrame";
import { mindmapLink, useStudentQuery, type Bookmark, type Material, type SearchResult } from "../data/studentApi";

type Library = "materials" | "mindmaps" | "bookmarks" | "search";
const titles = { materials: "Shared PDFs", mindmaps: "Mind maps", bookmarks: "Bookmarks", search: "Search results" };
const pageSize = 25;

export default function StudentLibraryPage({ view }: { view: Library }) {
  const [params, setParams] = useSearchParams();
  const term = (params.get("q") ?? "").trim();
  const rawOffset = Number(params.get("offset") ?? 0);
  const offset = Number.isSafeInteger(rawOffset) && rawOffset >= 0 ? rawOffset : 0;
  const paths = {
    materials: "/students/documents?pdf_only=true&",
    mindmaps: "/students/mindmaps?",
    bookmarks: "/students/bookmarks?",
    search: "/students/search?q=",
  };
  const path = paths[view] + (view === "search" ? encodeURIComponent(term) : `limit=${pageSize}&offset=${offset}`);
  const [revision, setRevision] = useState(0);
  const [actionError, setActionError] = useState("");
  const [removing, setRemoving] = useState(false);
  const { data, loading, error } = useStudentQuery<(Material | Bookmark | SearchResult)[]>(
    view === "search" && !term ? null : path, revision,
  );

  async function remove(bookmark: Bookmark) {
    setRemoving(true);
    setActionError("");
    try {
      await api.delete(`/students/bookmarks/${bookmark.mindmap_id}`, { params: { node_id: bookmark.node_id } });
      setRevision((value) => value + 1);
    } catch (err) {
      setActionError(apiError(err, "Could not remove the bookmark."));
    } finally {
      setRemoving(false);
    }
  }

  return (
    <StudentContentFrame>
      <h1 className="text-2xl font-bold">{titles[view]}</h1>
      {view === "search" && !term ? <p>Enter a topic or concept in the search box.</p> : (
        <>
          {loading && <p role="status">Loading…</p>}
          {error && <p role="alert">{error}</p>}
          {actionError && <p role="alert">{actionError}</p>}
          {data?.length === 0 && <p role="status">Nothing to show here yet.</p>}
          <ul className="space-y-2">
            {data?.map((item) => {
              const nodeId = "node_id" in item ? item.node_id : null;
              const title = "node_title" in item ? item.node_title ?? item.title : item.title;
              const canOpenMap = view !== "materials" && (!("has_mindmap" in item) || item.has_mindmap);
              const canOpenPdf = view === "materials" || ("is_pdf" in item && item.is_pdf);
              return (
                <li key={JSON.stringify([item.id, nodeId])} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white p-4">
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="text-sm text-slate-600">{item.subject} · Class {item.class_level}</p>
                  </div>
                  <div className="flex gap-4">
                    {canOpenPdf && (
                      <a className="font-semibold text-blue-700" href={api.getUri({ url: `/students/documents/${item.id}/pdf` })} target="_blank" rel="noreferrer">Open PDF</a>
                    )}
                    {canOpenMap && (
                      <Link className="font-semibold text-blue-700" to={mindmapLink(item.id, nodeId)}>Open mind map</Link>
                    )}
                    {"mindmap_id" in item && (
                      <button type="button" disabled={removing} onClick={() => void remove(item)} className="text-sm text-red-700">Remove bookmark</button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
          {view !== "search" && (offset > 0 || data?.length === pageSize) && (
            <nav aria-label="Pagination" className="flex gap-4">
              <button type="button" disabled={!offset || loading} onClick={() => setParams({ offset: String(Math.max(0, offset - pageSize)) })}>Previous</button>
              <button type="button" disabled={loading || data?.length !== pageSize} onClick={() => setParams({ offset: String(offset + pageSize) })}>Next</button>
            </nav>
          )}
        </>
      )}
    </StudentContentFrame>
  );
}
