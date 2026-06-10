import {
  LayoutDashboard,
  FilePlus,
  FileText,
  Clock,
  Bell,
  Settings,
  LogOut,
  GraduationCap,
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="w-72 min-h-screen bg-gradient-to-b from-blue-900 via-blue-800 to-sky-700 text-white shadow-2xl flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-blue-700/40">
        <div className="flex items-center gap-3">
          <GraduationCap size={32} />
          <div>
            <h1 className="text-xl font-black">Student Portal</h1>
            <p className="text-xs text-blue-200">University System</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        <SidebarItem
          icon={<LayoutDashboard size={20} />}
          label="Dashboard"
          active
        />

        <SidebarItem icon={<FilePlus size={20} />} label="Apply" />

        <SidebarItem icon={<FileText size={20} />} label="My Applications" />

        <SidebarItem icon={<Clock size={20} />} label="Track Status" />

        <SidebarItem icon={<Bell size={20} />} label="Notifications" />

        <SidebarItem icon={<Settings size={20} />} label="Settings" />
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-blue-700/40">
        <button className="flex items-center gap-3 w-full px-4 py-3 rounded-xl bg-red-500/20 hover:bg-red-500/30 transition-all">
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;

/* Sidebar Item Component */
function SidebarItem({ icon, label, active }) {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all
      ${
        active
          ? "bg-white text-blue-900 font-bold shadow-md"
          : "hover:bg-blue-600/40"
      }`}
    >
      {icon}
      <span className="text-sm">{label}</span>
    </div>
  );
}
