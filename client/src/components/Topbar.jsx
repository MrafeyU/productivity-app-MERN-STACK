
import { useAuth } from '../context/AuthContext';
import { Bell, Moon, Sun, Search } from "lucide-react";

export default function Topbar({ darkMode, setDarkMode }) {
  const { user } = useAuth();

  return (
    <header className="flex items-center h-15 justify-between px-4 sm:px-6 py-4 bg-bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="flex items-center gap-3 ml-auto">
        {/* Search (Desktop) */}
        <input 
          className="hidden md:block bg-white dark:bg-gray-800 dark:text-gray-200 shadow-soft rounded-2xl px-4 py-4 w-64 lg:w-98 xl:w-[32rem] outline-none transition-colors duration-300"
          placeholder="Search here..."
        />


        {/* Search Icon (Mobile) */}
        <button className="md:hidden bg-white dark:bg-gray-800 shadow-soft rounded-full p-2 transition-colors duration-300">
          <Search className="w-4 h-4 text-gray-600 dark:text-gray-200" />
        </button>

        {/* Dark Mode Toggle */}
        <button 
          onClick={() => setDarkMode(!darkMode)}
          className="bg-white dark:bg-gray-800 shadow-soft rounded-full p-2 sm:p-3 transition-colors duration-300"
        >
          {darkMode 
            ? <Sun className="w-4 h-4 text-yellow-400" /> 
            : <Moon className="w-4 h-4 text-gray-600" />}
        </button>

        {/* Notifications */}
        <button className="bg-white dark:bg-gray-800 shadow-soft rounded-full p-2 sm:p-3 transition-colors duration-300">
          <Bell className="w-4 h-4 text-gray-600 dark:text-gray-200" />
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-2 bg-white dark:bg-gray-800 shadow-soft rounded-lg px-2 sm:px-3 py-2 transition-colors duration-300">
          <div className="h-8 w-8 rounded-full overflow-hidden bg-primary/20 grid place-items-center text-primary font-semibold">
            {user?.avatar ? (
              <img 
                src={user.avatar} 
                alt="avatar" 
                className="h-full w-full object-cover"
              />
            ) : ('U')}
          </div>
          {/* Hide text on very small screens */}
          <div className="hidden sm:block text-sm">
            <div className="font-medium text-gray-900 dark:text-gray-100">
              {user?.name || 'User'}
            </div>
            <div className="text-muted dark:text-gray-400">
              {user?.email || 'user@email.com'}
            </div>
          </div>
          <span className="hidden sm:block text-gray-500 dark:text-gray-400">▾</span>
        </div>
      </div>
    </header>
  );
}
