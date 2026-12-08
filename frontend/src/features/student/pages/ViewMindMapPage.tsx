import { useState } from "react";
import type { Node } from "@xyflow/react";

import MindMapHeader from "../components/mindmap/MindMapHeader";
import MindMapCanvas from "../components/mindmap/MindMapCanvas";
import ConceptDetailsPanel from "../components/mindmap/ConceptDetailsPanel";

import type { MindMapNodeData } from "../components/mindmap/MindMapNode";

export default function ViewMindMapPage() {
  const [bookmarked, setBookmarked] = useState(false);
  const [selectedConcept, setSelectedConcept] =
    useState<MindMapNodeData | null>(null);

 const handleConceptSelect = (node: Node<MindMapNodeData>) => {
   setSelectedConcept(node.data);
 };

  return (
    <div className="min-h-screen bg-[#F8FAFF] p-5 md:p-7">
      <div className="mx-auto max-w-[1600px]">
        <MindMapHeader
          title="Real Numbers"
          subject="Mathematics"
          className="Class 10"
          bookmarked={bookmarked}
          onBookmark={() => setBookmarked((prev) => !prev)}
        />

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Interactive Mind Map
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Click on any concept to explore its details. Drag to move around.
            </p>
          </div>

          <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
            AI Generated
          </span>
        </div>

        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
          <MindMapCanvas onConceptSelect={handleConceptSelect} />

          <div>
            {selectedConcept ? (
              <ConceptDetailsPanel
                concept={selectedConcept}
                onClose={() => setSelectedConcept(null)}
              />
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <span className="text-xl">✦</span>
                </div>
                <h3 className="font-bold text-slate-900">Explore a Concept</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Select any node in the mind map to view its explanation here.
                </p>
              </div>
            )}

            <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="mb-3 font-bold text-slate-900">Mind Map Guide</h3>

              <div className="space-y-3 text-sm text-slate-600">
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full bg-blue-600" />
                  Main Topic
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full bg-blue-300" />
                  Main Branch
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full border border-slate-400 bg-white" />
                  Sub-concept
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
