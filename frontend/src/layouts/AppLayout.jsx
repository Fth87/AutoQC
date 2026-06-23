import { Outlet } from "react-router-dom";
import Sidebar from "@/components/dashboard/Sidebar";
import TopBar from "@/components/dashboard/TopBar";

export default function AppLayout() {
  return (
    <div className="min-h-screen flex bg-white">
      <Sidebar />
      <div className="flex-1 flex flex-col" style={{ marginLeft: 188 }}>
        <TopBar />
        <main
          className="flex-1 overflow-y-auto"
          style={{
            padding: "20px 24px",
            background: "#FFFFFF",
            minHeight: "calc(100vh - 52px)",
          }}
        >
          <Outlet />
          <footer
            className="text-center mt-8 pb-2"
            style={{ color: "#9CA3AF", fontSize: 12 }}
          >
            © 2026 AutoQC. All rights reserved.
          </footer>
        </main>
      </div>
    </div>
  );
}
