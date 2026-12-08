import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Panel,
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
  type NodeMouseHandler,
} from "@xyflow/react";

import MindMapToolbar from "./MindMapToolbar";

import MindMapNode from "./MindMapNode";
import type { MindMapNodeData } from "./MindMapNode";
import "@xyflow/react/dist/style.css";
import { useCallback, useMemo } from "react";

type MindMapFlowNode = Node<MindMapNodeData, "mindMap">;

const initialNodes: MindMapFlowNode[] = [
  {
    id: "main",
    type: "mindMap",
    position: { x: 390, y: 40 },
    data: { label: "Real Numbers", type: "main" },
  },
  {
    id: "fundamental",
    type: "mindMap",
    position: { x: 100, y: 190 },
    data: { label: "Fundamental Theorem", type: "branch" },
  },
  {
    id: "euclid",
    type: "mindMap",
    position: { x: 390, y: 190 },
    data: { label: "Euclid's Division Lemma", type: "branch" },
  },
  {
    id: "decimal",
    type: "mindMap",
    position: { x: 680, y: 190 },
    data: { label: "Decimal Expansion", type: "branch" },
  },
  {
    id: "prime",
    type: "mindMap",
    position: { x: 60, y: 340 },
    data: {
      label: "Prime Factorisation",
      description: "Unique prime factors",
      type: "concept",
    },
  },
  {
    id: "hcf",
    type: "mindMap",
    position: { x: 230, y: 340 },
    data: {
      label: "HCF and LCM",
      description: "Applications",
      type: "concept",
    },
  },
  {
    id: "algorithm",
    type: "mindMap",
    position: { x: 350, y: 340 },
    data: {
      label: "Division Algorithm",
      description: "a = bq + r",
      type: "concept",
    },
  },
  {
    id: "hcf-euclid",
    type: "mindMap",
    position: { x: 520, y: 340 },
    data: {
      label: "Finding HCF",
      description: "Repeated division",
      type: "concept",
    },
  },
  {
    id: "terminating",
    type: "mindMap",
    position: { x: 650, y: 340 },
    data: {
      label: "Terminating",
      description: "Finite decimal places",
      type: "concept",
    },
  },
  {
    id: "non-terminating",
    type: "mindMap",
    position: { x: 830, y: 340 },
    data: {
      label: "Non-terminating",
      description: "Repeating or non-repeating",
      type: "concept",
    },
  },
];

const initialEdges: Edge[] = [
  { id: "e1", source: "main", target: "fundamental", animated: true },
  { id: "e2", source: "main", target: "euclid", animated: true },
  { id: "e3", source: "main", target: "decimal", animated: true },
  { id: "e4", source: "fundamental", target: "prime" },
  { id: "e5", source: "fundamental", target: "hcf" },
  { id: "e6", source: "euclid", target: "algorithm" },
  { id: "e7", source: "euclid", target: "hcf-euclid" },
  { id: "e8", source: "decimal", target: "terminating" },
  { id: "e9", source: "decimal", target: "non-terminating" },
];

interface MindMapCanvasProps {
  onConceptSelect: (node: Node<MindMapNodeData>) => void;
}

export default function MindMapCanvas({ onConceptSelect }: MindMapCanvasProps) {
  const [nodes, setNodes, onNodesChange] =
    useNodesState<MindMapFlowNode>(initialNodes);

  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const nodeTypes = useMemo(() => ({ mindMap: MindMapNode }), []);

  const handleNodeClick: NodeMouseHandler<MindMapFlowNode> = useCallback(
    (_, node) => {
      onConceptSelect(node);
    },
    [onConceptSelect],
  );

  return (
    <div className="h-[620px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-[#FBFCFF]">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={handleNodeClick}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.3}
        maxZoom={1.8}
        nodesConnectable={false}
        elementsSelectable
      >
        {/* Canvas Background */}
        <Background color="#CBD5E1" gap={24} size={1} />

        {/* Custom Toolbar */}
        <Panel position="top-right">
          <MindMapToolbar />
        </Panel>

        {/* Mini Map */}
        <MiniMap
          nodeColor={(node) => {
            const data = node.data as MindMapNodeData;

            if (data.type === "main") return "#2563EB";
            if (data.type === "branch") return "#93C5FD";

            return "#CBD5E1";
          }}
          maskColor="rgba(241,245,249,0.65)"
          pannable
          zoomable
        />
      </ReactFlow>
    </div>
  );
}
