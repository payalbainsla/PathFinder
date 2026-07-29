import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, Map, Code, MessageSquare, FileText, BookOpen, Brain,  LogOut } from "lucide-react";
import { useUser } from "../../context/UserContext";

const links = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/roadmap", icon: Map, label: "Roadmap" },
  { to: "/skills", icon: Code, label: "Skills" },
   { to: "/quiz", icon: Brain, label: "Quiz" }, 
  { to: "/interview-prep", icon: MessageSquare, label: "Interview Prep" },
  { to: "/resume", icon: FileText, label: "Resume" },
  { to: "/study-env", icon: BookOpen, label: "Study Env" }
];

function Sidebar() {
   const { user, setUser } = useUser();
   const navigate = useNavigate();
   
  const handleLogout = () => {
  setUser({ ...user, isLoggedIn: false, isNewUser: false });
  navigate("/");
};
  
  return (
    <div className="w-64 h-screen bg-[#1A1525] border-r border-white/10 flex flex-col justify-between fixed left-0 top-0">
      
      <div>
        <div className="px-6 py-6">
          <p className="text-white font-medium text-lg">PathFinder</p>
        </div>

 {/* User info */}
<div 
  onClick={() => navigate("/profile")}
  className="px-6 pb-4 flex items-center gap-3 border-b border-white/10 mb-3 cursor-pointer hover:bg-white/[0.03]"
>
  <div className="w-9 h-9 rounded-full bg-[#7F77DD]/20 flex items-center justify-center overflow-hidden flex-shrink-0">
    {user.profilePhoto ? (
      <img src={user.profilePhoto} alt="Profile" className="w-full h-full object-cover" />
    ) : (
      <span className="text-white text-sm font-medium">{user.name.charAt(0)}</span>
    )}
  </div>
  <div className="overflow-hidden">
    <p className="text-white text-sm font-medium truncate">{user.name}</p>
    <p className="text-gray-500 text-xs truncate">{user.email}</p>
  </div>
</div>

{/* Points badge — Sidebar me */}
{(user.points || 0) > 0 && (
  <div className="mx-3 mb-3 bg-[#7F77DD]/10 border border-[#7F77DD]/20 rounded-lg px-3 py-2 flex items-center justify-between">
    <p className="text-[#AFA9EC] text-xs font-medium">⭐ Points</p>
    <p className="text-white text-xs font-medium">{user.points}</p>
  </div>
)}

        <nav className="flex flex-col gap-1 px-3">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${
                    isActive 
                      ? "bg-[#7F77DD]/15 text-[#AFA9EC]" 
                      : "text-gray-400"
                  }`
                }
              >
                <Icon size={18} />
                {link.label}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="px-3 pb-6">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-400 w-full"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>

    </div>
  );
}

export default Sidebar;