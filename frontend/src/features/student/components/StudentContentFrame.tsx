import type { ReactNode } from "react";
import StudentSidebar from "./StudentSidebar";
import StudentNavbar from "./StudentNavbar";

export default function StudentContentFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F5F7FF]">
      <StudentSidebar />
      <main className="min-h-screen md:ml-[290px]">
        <StudentNavbar />
        <div className="mx-auto max-w-[1600px] space-y-6 p-5 md:p-7 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
