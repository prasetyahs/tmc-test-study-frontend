import { Search, LogOut } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useNavigate } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import CalenderIcon from "../icons/IconCalender"
import { logout } from "@/store/authSlice"
import type { RootState } from "@/store"

export default function Header() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const currentUser = useSelector((state: RootState) => state.auth.currentUser)

  const handleLogout = () => {
    dispatch(logout())
    navigate("/login")
  }

  const displayName = currentUser?.name ?? "Guest"
  const displayRole = currentUser?.role ?? ""
  const displayAvatar = currentUser?.avatar ?? ""
  const initials = displayName.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)

  return (
    <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8">
      <div className="flex-1 relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <Input
          type="text"
          placeholder="Search"
          className="w-full pl-10 h-11 bg-slate-100 border-none rounded-sm focus-visible:ring-1 focus-visible:ring-slate-300 text-slate-600 placeholder:text-slate-400"
        />
      </div>

      <div className="flex items-center gap-6 ml-4">
        <button className="text-slate-500 hover:text-slate-700 transition">
          <CalenderIcon width={24}/>
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-4 hover:bg-slate-50 p-2 rounded-sm transition">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-slate-700 leading-tight">{displayName}</p>
                <p className="text-xs text-slate-500">{displayRole}</p>
              </div>
              <div className="relative">
                <Avatar className="h-10 w-10 border border-slate-200">
                  <AvatarImage src={displayAvatar} alt={`@${displayName}`} />
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48 mt-2 p-2 rounded-xl shadow-lg border border-slate-100">
            <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-slate-600 hover:text-slate-900 rounded-lg p-3">
              <LogOut className="mr-2 h-4 w-4 text-slate-500" />
              <span>Log Out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}

