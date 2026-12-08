import { Link } from "react-router-dom";
import { FileText, ArrowRight } from "lucide-react";

export default function TeacherPDFSection({ count }: { count: number }) {
  return (
    <section className="rounded-[20px] border border-slate-100 bg-white p-5 shadow-sm md:px-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-purple-50">
            <FileText size={34} className="text-purple-600" />
          </div>

          <div>
            <h2 className="text-lg font-extrabold text-slate-900 md:text-xl">
              PDFs Uploaded by Teacher
            </h2>
            <p className="mt-1 text-sm text-slate-600 md:text-base">
              {count === 1 ? "1 shared PDF" : `${count} shared PDFs`}
            </p>
          </div>
        </div>

        <Link
          to="/student/materials"
          className="inline-flex items-center justify-center gap-2 self-start rounded-full border border-blue-600 px-5 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-50 sm:self-auto"
        >
          View PDFs <ArrowRight size={18} />
        </Link>
      </div>

    </section>
  );
}
