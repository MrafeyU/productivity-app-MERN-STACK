
import React, { useState, useEffect } from "react";

const Reminders = () => {
  const [reminders, setReminders] = useState([]);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  // Fetch reminders from backend
  const fetchReminders = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5001'}/api/reminders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      setReminders(data);
    } catch (err) {
      console.error("Error fetching reminders:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReminders();
  }, []);

  // Add a new reminder
  const addReminder = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5001'}/api/reminders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, date, note }),
      });
      const newReminder = await res.json();
      setReminders([...reminders, newReminder]);
      setName("");
      setDate("");
      setNote("");
    } catch (err) {
      console.error("Error adding reminder:", err);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">
        Reminders
      </h2>

      {/* Form */}
      <form
        onSubmit={addReminder}
        className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-3"
      >
        <input
          type="text"
          placeholder="Reminder Title"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <input
          type="text"
          placeholder="Note (optional)"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary col-span-1 md:col-span-3"
        />
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium col-span-1 md:col-span-3"
        >
          Add Reminder
        </button>
      </form>

      {/* Reminders List */}
      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : reminders.length === 0 ? (
        <p className="text-gray-500">No reminders yet</p>
      ) : (
        <ul className="space-y-4">
          {reminders.map((r) => (
            <li
              key={r._id}
              className="p-4 border rounded-lg shadow-sm bg-white dark:bg-gray-800 flex flex-col"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-100">
                  {r.name}
                </h3>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {r.date}
                </span>
              </div>
              {r.note && (
                <p className="mt-2 text-gray-700 dark:text-gray-300">{r.note}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Reminders;
