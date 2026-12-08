import StudentSidebar from "../components/StudentSidebar";
import StudentNavbar from "../components/StudentNavbar";
import WelcomeBanner from "../components/WelcomeBanner";
import DashboardStats from "../components/DashboardStats";
import TeacherPDFSection from "../components/TeacherPDFSection";
import BookmarkedTopics from "../components/BookmarkedTopics";
import RecentMindMaps from "../components/RecentMindMaps";

export default function StudentDashboardPage() {
  return (
    <div className="min-h-screen bg-[#F5F7FF]">
      <StudentSidebar />

      <main className="min-h-screen md:ml-[290px]">
        <StudentNavbar />

        <div className="mx-auto max-w-[1600px] space-y-6 p-5 md:p-7 lg:p-8">
          <WelcomeBanner />

          <DashboardStats />

          <TeacherPDFSection />

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <BookmarkedTopics />
            <RecentMindMaps />
          </div>
        </div>
      </main>
    </div>
  );
}
