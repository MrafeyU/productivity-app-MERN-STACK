
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  BarChart3,
  CheckCircle2,
  Calendar,
  Bell,
  MessageSquare,
  Bot,
  Settings,
  LogOut,
} from "lucide-react";

const items = [
  { to: "/dashboard", label: "Dashboard", icon: <BarChart3 className="w-5 h-5" /> },
  { to: "/tasks", label: "Tasks", icon: <CheckCircle2 className="w-5 h-5" /> },
  { to: "/calendar", label: "Calendar", icon: <Calendar className="w-5 h-5" /> },
  { to: "/reminders", label: "Reminders", icon: <Bell className="w-5 h-5" /> },
  { to: "/messages", label: "Messages", icon: <MessageSquare className="w-5 h-5" /> },
  { to: "/chat", label: "AI Assistant", icon: <Bot className="w-5 h-5" /> },
  { to: "/settings", label: "Settings", icon: <Settings className="w-5 h-5" /> },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const classes = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors duration-300 
     ${
       isActive
         ? "bg-primary text-white shadow-md"
         : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
     }`;

  return (
    <>
      {/* Sidebar for desktop/tablet */}
      <aside className="hidden md:flex flex-col  w-52 lg:w-58 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 min-h-screen p-4 transition-colors duration-300">
        <div className="flex items-center gap-2 px-3 py-3">
          <div className="h-8 w-8 rounded-xl bg-primary/20 grid place-items-center text-primary font-bold">
            ◆
          </div>
          <span className="font-semibold text-gray-800 dark:text-gray-100">
            Your Dash
          </span>
        </div>

        <nav className="mt-6 flex flex-col gap-2">
          {items.map((it) => (
            <NavLink key={it.to} to={it.to} className={classes}>
              <span>{it.icon}</span>
              <span className="capitalize">{it.label}</span>
            </NavLink>
          ))}
        </nav>

        <button
          onClick={() => {
            logout();
            navigate("/login");
          }}
          className="mt-6 w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors duration-300"
        >
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>
      </aside>

      {/* Floating bottom nav for mobile */}
      <nav className="fixed bottom-4 left-1/2 transform -translate-x-1/2 md:hidden bg-white dark:bg-gray-900 rounded-2xl shadow-lg px-4 py-2 flex gap-4 w-[90%] justify-between items-center">
        {items.map((it) => (
          <NavLink
            key={it.to}
            to={it.to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center py-2 text-sm ${
                isActive ? "text-primary" : "text-gray-600 dark:text-gray-300 hover:text-primary"
              }`
            }
          >
            {it.icon}
            <span className="text-xs">{it.label}</span>
          </NavLink>
        ))}

        {/* Logout */}
        <button
          onClick={() => {
            logout();
            navigate("/login");
          }}
          className="flex flex-col items-center justify-center py-2 text-sm text-red-500"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-xs">Sign Out</span>
        </button>
      </nav>
    </>
  );
}
