import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { motion } from "framer-motion";

export default function CalendarWidget({ value, onChange }) {
  const [view, setView] = useState("week"); // default to week view
  const navigate = useNavigate();

  return (
    <motion.div
      className="bg-white dark:bg-gray-700 rounded-2xl shadow-soft p-4 md:p-6 transition-colors duration-300 cursor-pointer hover:shadow-md overflow-x-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      onClick={() => navigate("/calendar")}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="text-gray-900 dark:text-gray-100 font-semibold">September 2025</div>
        <div className="flex gap-2">
          <button
            className={`text-sm px-3 py-1 rounded-lg transition ${
              view === "day" ? "bg-primary text-white" : "bg-bg"
            }`}
            onClick={(e) => { e.stopPropagation(); setView("day"); }}
          >
            Day
          </button>
          <button
            className={`text-sm px-3 py-1 rounded-lg transition ${
              view === "week" ? "bg-primary text-white" : "bg-bg"
            }`}
            onClick={(e) => { e.stopPropagation(); setView("week"); }}
          >
            Week
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <Calendar
          value={value}
          onChange={onChange}
          className="text-sm md:text-base"
        />
      </div>
    </motion.div>
  );
}
