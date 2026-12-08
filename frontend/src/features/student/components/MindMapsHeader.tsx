import { Network } from "lucide-react";

export default function MindMapsHeader() {
  return (
    <div className="mb-8 flex items-center gap-4">
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
        <Network size={31} />
      </div>

      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Mind Maps
        </h1>

        <p className="mt-1 text-sm text-slate-600 md:text-base">
          Explore and revise key concepts through interactive mind maps.
        </p>
      </div>
    </div>
  );
}
