import { useState } from "react";

export default function MeetingsModal({ open, onClose, onSave }) {
  const [meeting, setMeeting] = useState({
    title: "",
    date: "",
    time: "",
    description: "",
  });

  const handleChange = (e) => {
    setMeeting({ ...meeting, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    if (!meeting.title || !meeting.date || !meeting.time) {
      alert("Title, date, and time are required!");
      return;
    }
    onSave(meeting);
    setMeeting({ title: "", date: "", time: "", description: "" });
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">
          Add Meeting
        </h2>

        <div className="space-y-3">
          <input
            name="title"
            placeholder="Meeting Title"
            value={meeting.title}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:text-gray-100"
          />
          <input
            type="date"
            name="date"
            value={meeting.date}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:text-gray-100"
          />
          <input
            type="time"
            name="time"
            value={meeting.time}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:text-gray-100"
          />
          <input
            name="description"
            placeholder="Description (optional)"
            value={meeting.description}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:text-gray-100"
          />
        </div>

        <div className="flex justify-end gap-2 mt-5">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-500"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
