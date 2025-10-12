/**
 * Main App Component
 * Productivity App - MERN Stack Frontend
 * 
 * Features:
 * - Dark/Light mode toggle
 * - Responsive sidebar navigation
 * - Protected routes
 * - Task management
 * - Goal tracking
 * - Calendar integration
 * - Messaging system
 */

import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar.jsx";
import Topbar from "./components/Topbar.jsx";
import ChatButton from "./components/ChatButton.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Tasks from "./pages/Tasks.jsx";
import CalendarPage from "./pages/CalendarPage.jsx";
import Messages from "./pages/Messages.jsx";
import Profile from "./pages/Profile.jsx";
import Reminders from "./pages/RemindersPage.jsx";
import ChatPage from "./pages/ChatPage.jsx";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Toggle dark mode and update HTML class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className="flex flex-col md:flex-row gap-6 p-4 bg-white dark:bg-gray-900 transition-colors duration-300">
      <Sidebar />
      <div className="flex-1 bg-white dark:bg-gray-900 transition-colors duration-300">
        <Topbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <div className="p-6 ">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/reminders" element={<Reminders />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/settings" element={<Profile />} />
          </Routes>
        </div>
      </div>
      
      {/* AI Chat Bot */}
      <ChatButton />
    </div>
  );
}
