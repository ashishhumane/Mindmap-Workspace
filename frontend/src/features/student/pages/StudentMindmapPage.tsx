import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import api, { apiError } from "../../../services/api";
import StudentContentFrame from "../components/StudentContentFrame";
import { useStudentQuery, type Concept, type Mindmap } from "../data/studentApi";

function ConceptBranch({ node, selected, choose }: {
  node: Concept;
  selected: string | null;
  choose: (node: Concept) => void;
}) {
  return (
    <li>
      <button type="button" aria-pressed={selected === node.id} onClick={() => choose(node)}
        className="rounded-lg px-3 py-2 text-left text-blue-800 hover:bg-blue-50 aria-pressed:bg-blue-100">
        {node.title}
      </button>
      {node.children.length > 0 && (
        <ul className="ml-4 border-l border-slate-200 pl-3">
          {node.children.map((child) => <ConceptBranch key={child.id} node={child} selected={selected} choose={choose} />)}
        </ul>
      )}
    </li>
  );
}

function findConcept(node: Concept, id: string | null): Concept | undefined {
  if (node.id === id) return node;
  for (const child of node.children) {
    const match = findConcept(child, id);
    if (match) return match;
  }
}

function Lesson({ map, initialNode }: { map: Mindmap; initialNode: string | null }) {
  const [node, setNode] = useState(() => findConcept(map.tree, initialNode) ?? map.tree);
  const [saved, setSaved] = useState<Set<string>>(() => new Set());
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function bookmark() {
    setError("");
    setPending(true);
    try {
      await api.post(`/students/documents/${map.id}/bookmarks`, { node_id: node.id });
      setSaved((current) => new Set(current).add(node.id));
    } catch (err) {
      setError(apiError(err, "Could not save this bookmark."));
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <h1 className="text-2xl font-bold">{map.title}</h1>
      <p className="text-slate-600">{map.subject} · Class {map.class_level}</p>
      <div className="grid gap-4 lg:grid-cols-2">
        <ul className="rounded-xl bg-white p-4">
          <ConceptBranch node={map.tree} selected={node.id} choose={(concept) => { setNode(concept); setError(""); }} />
        </ul>
        <section className="self-start rounded-xl bg-white p-5" aria-label="Concept details">
          <h2 className="text-lg font-bold">{node.title}</h2>
          {node.summary && <p className="mt-2 whitespace-pre-wrap">{node.summary}</p>}
          <button type="button" onClick={() => void bookmark()} disabled={pending || saved.has(node.id)}
            className="mt-4 rounded-lg bg-blue-700 px-3 py-2 font-semibold text-white disabled:opacity-60">
            {saved.has(node.id) ? "Bookmarked" : pending ? "Saving…" : "Bookmark concept"}
          </button>
          {error && <p role="alert" className="mt-2 text-red-700">{error}</p>}
        </section>
      </div>
    </>
  );
}

export default function StudentMindmapPage() {
  const { documentId } = useParams();
  const [params] = useSearchParams();
  const { data, error, loading } = useStudentQuery<Mindmap>(`/students/documents/${documentId}/mindmap`);
  return (
    <StudentContentFrame>
      <Link className="font-semibold text-blue-700" to="/student/mind-maps">All mind maps</Link>
      {loading && <p role="status">Loading mind map…</p>}
      {error && <p role="alert">{error}</p>}
      {data && <Lesson key={JSON.stringify([data.mindmap_id, params.get("node")])} map={data} initialNode={params.get("node")} />}
    </StudentContentFrame>
  );
}
