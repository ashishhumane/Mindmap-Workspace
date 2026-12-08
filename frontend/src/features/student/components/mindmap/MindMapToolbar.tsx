import { ZoomIn, ZoomOut, Maximize, RotateCcw, Maximize2 } from "lucide-react";

import { useReactFlow } from "@xyflow/react";

interface MindMapToolbarProps {
  onFullscreen?: () => void;
}

export default function MindMapToolbar({ onFullscreen }: MindMapToolbarProps) {
  const { zoomIn, zoomOut, fitView, setViewport } = useReactFlow();

  const handleReset = () => {
    setViewport({ x: 0, y: 0, zoom: 1 }, { duration: 400 });
  };

  const buttonClass =
    "flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600";

  return (
    <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
      {/* Zoom In */}
      <button
        onClick={() => zoomIn({ duration: 300 })}
        className={buttonClass}
        title="Zoom In"
        aria-label="Zoom in"
      >
        <ZoomIn size={19} />
      </button>

      {/* Zoom Out */}
      <button
        onClick={() => zoomOut({ duration: 300 })}
        className={buttonClass}
        title="Zoom Out"
        aria-label="Zoom out"
      >
        <ZoomOut size={19} />
      </button>

      <div className="mx-1 h-6 w-px bg-slate-200" />

      {/* Fit to Screen */}
      <button
        onClick={() => fitView({ padding: 0.2, duration: 400 })}
        className={buttonClass}
        title="Fit to Screen"
        aria-label="Fit to screen"
      >
        <Maximize size={18} />
      </button>

      {/* Reset View */}
      <button
        onClick={handleReset}
        className={buttonClass}
        title="Reset View"
        aria-label="Reset view"
      >
        <RotateCcw size={17} />
      </button>

      {onFullscreen && (
        <>
          <div className="mx-1 h-6 w-px bg-slate-200" />

          <button
            onClick={onFullscreen}
            className={buttonClass}
            title="Fullscreen"
            aria-label="Fullscreen"
          >
            <Maximize2 size={18} />
          </button>
        </>
      )}
    </div>
  );
}
