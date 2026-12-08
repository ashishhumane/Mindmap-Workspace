import { Handle, Position, type NodeProps } from "@xyflow/react";

export interface MindMapNodeData extends Record<string, unknown> {
  label: string;
  type: "main" | "branch" | "concept";
  description?: string;
}

export default function MindMapNode({ data }: NodeProps) {
  const nodeData = data as MindMapNodeData;

  const styles = {
    main: "border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-200",
    branch: "border-blue-300 bg-blue-50 text-slate-900",
    concept: "border-slate-200 bg-white text-slate-700 shadow-sm",
  };

  return (
    <div
      className={`min-w-36 max-w-52 rounded-xl border-2 px-5 py-3 text-center transition hover:shadow-md ${styles[nodeData.type]}`}
    >
      <Handle type="target" position={Position.Top} className="!bg-blue-500" />

      <p className="text-sm font-bold">{nodeData.label}</p>

      {nodeData.description && (
        <p className="mt-1 text-xs opacity-75">{nodeData.description}</p>
      )}

      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-blue-500"
      />
    </div>
  );
}
