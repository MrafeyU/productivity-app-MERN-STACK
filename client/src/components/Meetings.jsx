
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Meetings({ items, refreshMeetings }) {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [highlight, setHighlight] = useState("");
  const [time, setTime] = useState("");

  const token = localStorage.getItem("token");

  // Add a new meeting
  const addMeeting = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5001'}/api/meetings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, highlight, time }),
      });
      const data = await res.json();
      // refresh meetings on parent
      refreshMeetings && refreshMeetings();
      setTitle("");
      setHighlight("");
      setTime("");
      setShowForm(false);
    } catch (err) {
      console.error("Error adding meeting:", err);
    }
  };

  return (
    <motion.div
      className="bg-white dark:bg-gray-700 rounded-2xl shadow-soft p-6 transition-colors duration-300"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="text-gray-900 dark:text-gray-100 font-medium">Today Meetings</div>
        <button
          className="text-primary text-sm px-3 py-1 rounded-lg bg-bg hover:bg-primary hover:text-white transition"
          onClick={() => setShowForm(!showForm)}
        >
          +Meeting
        </button>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.form
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            onSubmit={addMeeting}
            className="mb-4 p-4 bg-bg dark:bg-gray-600 rounded-lg space-y-2"
          >
            <input
              type="text"
              placeholder="Meeting Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-2 rounded-lg bg-white dark:bg-gray-500 text-gray-900 dark:text-gray-100"
              required
            />
            <input
              type="text"
              placeholder="Highlight"
              value={highlight}
              onChange={(e) => setHighlight(e.target.value)}
              className="w-full p-2 rounded-lg bg-white dark:bg-gray-500 text-gray-900 dark:text-gray-100"
            />
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full p-2 rounded-lg bg-white dark:bg-gray-500 text-gray-900 dark:text-gray-100"
              required
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-3 py-1 bg-gray-200 dark:bg-gray-600 rounded-lg text-gray-700 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-500 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-3 py-1 bg-primary text-white rounded-lg hover:opacity-90 transition"
              >
                Add
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="space-y-3">
        {items.map((m, i) => (
          <motion.div
            key={i}
            className="flex items-center justify-between p-2 rounded-lg hover:bg-bg dark:hover:bg-gray-600 transition"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <div>
              <div className="text-gray-900 dark:text-gray-100 font-medium">{m.title}</div>
              {m.highlight && <div className="text-xs text-red-500">{m.highlight}</div>}
            </div>
            <div className="text-sm text-muted">{m.time}</div>
          </motion.div>
        ))}
        {items.length === 0 && <div className="text-muted text-sm">No meetings today.</div>}
      </div>
    </motion.div>
  );
}
