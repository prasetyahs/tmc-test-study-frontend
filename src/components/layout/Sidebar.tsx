import { NavLink } from "react-router-dom"
import { Home, FileText } from "lucide-react"
import Logo from "@/assets/logo.png"
import TargetIcon from "@/components/icons/IconTarget"

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-slate-200 h-screen flex flex-col">
      <div className="h-16 flex items-center justify-between px-6 mb-4">
        <h1 className="text-2xl font-bold">
          <img src={Logo} alt="Logo" width={100} />
        </h1>
        <TargetIcon className="w-6 h-6 flex-shrink-0" />
      </div>

      <nav className="flex-1 px-[9px] space-y-2">
        <NavLink
          to="/dashboard"
          style={({ isActive }) => isActive ? { background: 'linear-gradient(to right, #4F92E3, #154886)' } : {}}
          className={({ isActive }) =>
            `flex items-center gap-2 px-4 py-[14px] rounded-lg transition-colors ${
              isActive
                ? "text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`
          }
        >
          <Home className="w-5 h-5" />
          <span className="font-medium text-sm">Dashboard</span>
        </NavLink>

        <NavLink
          to="/todo"
          style={({ isActive }) => isActive ? { background: 'linear-gradient(to right, #4F92E3, #154886)' } : {}}
          className={({ isActive }) =>
            `flex items-center gap-2 px-4 py-[14px] rounded-lg transition-colors ${
              isActive
                ? "text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`
          }
        >
          <FileText className="w-5 h-5" />
          <span className="font-medium text-sm">Todo</span>
        </NavLink>
      </nav>
    </aside>
  )
}
