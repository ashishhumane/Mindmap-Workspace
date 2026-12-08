import { BookOpen, X } from "lucide-react";
import type { MindMapNodeData } from "./MindMapNode";

interface ConceptDetailsPanelProps {
  concept: MindMapNodeData | null;
  onClose: () => void;
}

export default function ConceptDetailsPanel({
  concept,
  onClose,
}: ConceptDetailsPanelProps) {
  if (!concept) return null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
            <BookOpen size={19} />
          </div>
          <h3 className="font-bold text-slate-900">Concept Details</h3>
        </div>

        <button
          onClick={onClose}
          aria-label="Close concept details"
          className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
        >
          <X size={18} />
        </button>
      </div>

      <h4 className="text-lg font-bold text-blue-700">{concept.label}</h4>

      <p className="mt-3 text-sm leading-6 text-slate-600">
        {concept.description ||
          "Explore this concept to understand how it connects with the other topics in this chapter."}
      </p>

      <div className="mt-5 rounded-xl bg-blue-50 p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-blue-700">
          Learning tip
        </p>
        <p className="mt-2 text-sm leading-6 text-slate-700">
          Follow the connected branches in the mind map to understand the
          relationship between this concept and the main topic.
        </p>
      </div>
    </div>
  );
}
