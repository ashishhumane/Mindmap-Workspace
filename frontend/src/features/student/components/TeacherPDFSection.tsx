import { FileText, ArrowRight } from "lucide-react";
import { teacherPDFs } from "../data/dashboardData";

export default function TeacherPDFSection() {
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
              Study materials and resources shared by your teacher.
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            // Connect to your PDFs page.
            window.location.href = "/student/materials";
          }}
          className="inline-flex items-center justify-center gap-2 self-start rounded-full border border-blue-600 px-5 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-50 sm:self-auto"
        >
          View PDFs <ArrowRight size={18} />
        </button>
      </div>

      {/* Demo PDF list */}
      {/* <div className="mt-5 grid gap-2 border-t border-slate-100 pt-4 sm:grid-cols-3">
        {teacherPDFs.map((pdf) => (
          <div
            key={pdf.id}
            className="flex items-center gap-3 rounded-xl bg-slate-50 p-3"
          >
            <FileText className="shrink-0 text-purple-600" size={21} />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-800">
                {pdf.name}
              </p>
              <p className="text-xs text-slate-500">
                {pdf.subject} · {pdf.size}
              </p>
            </div>
          </div>
        ))}
      </div> */}
    </section>
  );
}
