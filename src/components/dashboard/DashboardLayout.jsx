import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

function DashboardLayout() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="ml-64 w-full min-h-screen bg-[#0F0B1A] p-8">
        <Outlet />
      </div>
    </div>
  );
}

export default DashboardLayout;