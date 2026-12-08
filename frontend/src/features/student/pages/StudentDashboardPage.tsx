import { useState } from "react";
import StudentContentFrame from "../components/StudentContentFrame";
import WelcomeBanner from "../components/WelcomeBanner";
import DashboardStats from "../components/DashboardStats";
import TeacherPDFSection from "../components/TeacherPDFSection";
import BookmarkedTopics from "../components/BookmarkedTopics";
import RecentMindMaps from "../components/RecentMindMaps";
import { useStudentQuery, type Dashboard } from "../data/studentApi";

export default function StudentDashboardPage() {
  const [revision, setRevision] = useState(0);
  const { data, loading, error } = useStudentQuery<Dashboard>("/students/dashboard", revision);
  return (
    <StudentContentFrame>
      <WelcomeBanner />
      {loading && <p role="status">Loading your dashboard…</p>}
      {error && (
        <div role="alert">
          <p>{error}</p>
          <button type="button" className="mt-2 font-semibold text-blue-700" onClick={() => setRevision((value) => value + 1)}>Retry</button>
        </div>
      )}
      {data && (
        <>
          <DashboardStats dashboard={data} />
          <TeacherPDFSection count={data.shared_pdfs_available} />
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <BookmarkedTopics topics={data.top_bookmarked_topics} />
            <RecentMindMaps maps={data.recent_mind_maps} />
          </div>
        </>
      )}
    </StudentContentFrame>
  );
}
