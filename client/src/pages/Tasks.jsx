
import { useEffect, useMemo, useState } from "react";
import api from "../api/axios";
import { motion, AnimatePresence } from "framer-motion";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [form, setForm] = useState({ title: "", description: "", status: "pending", progress: 0, dueDate: "", assignedBy: "" });
  const [editingId, setEditingId] = useState(null);

  const statusColor = (s) => ({
    "in-progress": "text-yellow-600",
    "completed": "text-green-600",
    "closed": "text-blue-600",
    "pending": "text-gray-500",
  }[s] || "text-gray-500");

  const barColor = (s) => ({
    "in-progress": "bg-yellow-500",
    "completed": "bg-green-500",
    "closed": "bg-blue-500",
    "pending": "bg-gray-400",
  }[s] || "bg-gray-400");

  const fetchTasks = async () => {
    const { data } = await api.get("/api/tasks");
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const filtered = useMemo(() => tasks.filter(t => filter === "all" ? true : t.status === filter), [tasks, filter]);

  const submit = async (e) => {
    e.preventDefault();
    if (editingId) await api.put(`/api/tasks/${editingId}`, form);
    else await api.post("/api/tasks", form);
    setForm({ title: "", description: "", status: "pending", progress: 0, dueDate: "", assignedBy: "" });
    setEditingId(null);
    fetchTasks();
  };

  const edit = (t) => {
    setEditingId(t._id);
    setForm({
      title: t.title,
      description: t.description,
      status: t.status,
      progress: t.progress,
      dueDate: t.dueDate?.slice(0, 10) || "",
      assignedBy: t.assignedBy || "",
    });
  };

  const del = async (id) => {
    await api.delete(`/api/tasks/${id}`);
    fetchTasks();
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Tasks list */}
      <div className="bg-white dark:bg-gray-700 rounded-2xl p-4 shadow-soft overflow-x-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-4 gap-2 md:gap-0">
          <div className="font-medium text-gray-900 dark:text-gray-100">All Tasks</div>
          <div className="flex gap-2 flex-wrap">
            {["all", "pending", "in-progress", "completed", "closed"].map(s => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`px-3 py-1 rounded-lg transition ${
                  filter === s ? "bg-primary text-white" : "bg-bg-white dark:bg-gray-600 text-gray-900 dark:text-gray-100"
                }`}
              >
                {s.replace("-", " ")}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y">
          <AnimatePresence>
            {filtered.map((t, i) => (
              <motion.div
                key={t._id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3"
              >
                <div>
                  <div className="font-medium text-gray-900 dark:text-gray-100">{t.title}</div>
                  <div className="text-sm text-muted">{t.description}</div>
                </div>
                <div className={`text-sm font-medium ${statusColor(t.status)}`}>{t.status.replace("-", " ")}</div>
                <div className="w-full md:w-40 h-2 bg-bg rounded-full overflow-hidden">
                  <div className={`h-full ${barColor(t.status)}`} style={{ width: `${t.progress || 0}%` }} />
                </div>
                <div className="text-sm text-muted">{t.dueDate ? new Date(t.dueDate).toLocaleDateString() : "—"}</div>
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-bg-white dark:bg-gray-600 rounded-lg" onClick={() => edit(t)}>Edit</button>
                  <button className="px-3 py-1 bg-red-50 text-red-600 rounded-lg" onClick={() => del(t._id)}>Delete</button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Add/Edit Task Form below tasks */}
        <div className="mt-6 bg-gray-100 dark:bg-gray-700 rounded-2xl p-4 shadow-soft">
          <div className="font-medium text-gray-900 dark:text-gray-100 mb-2">{editingId ? "Edit Task" : "Add Task"}</div>
          <form onSubmit={submit} className="space-y-3">
            <input
              className="w-full bg-gray-200 dark:bg-gray-600 rounded-lg px-3 py-2"
              placeholder="Title"
              value={form.title}
              onChange={e => setForm({ ...form, title: e.target.value })}
              required
            />
            <textarea
              className="w-full bg-gray-200 dark:bg-gray-600 rounded-lg px-3 py-2"
              placeholder="Description"
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                className="bg-gray-200 dark:bg-gray-600 text-gray-900 dark:text-gray-200 rounded-lg px-3 py-2"
                value={form.status}
                onChange={e => setForm({ ...form, status: e.target.value })}
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="closed">Closed</option>
              </select>
              <input
                type="number"
                min="0"
                max="100"
                className="bg-gray-200 dark:bg-gray-600 text-gray-900 dark:text-gray-200 rounded-lg px-3 py-2"
                placeholder="Progress %"
                value={form.progress}
                onChange={e => setForm({ ...form, progress: Number(e.target.value) })}
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="date"
                className="bg-gray-200 dark:bg-gray-600 text-gray-900 dark:text-gray-200 rounded-lg px-3 py-2"
                value={form.dueDate}
                onChange={e => setForm({ ...form, dueDate: e.target.value })}
              />
              <input
                className="bg-gray-200 dark:bg-gray-600 rounded-lg px-3 py-2"
                placeholder="Assign By"
                value={form.assignedBy}
                onChange={e => setForm({ ...form, assignedBy: e.target.value })}
              />
            </div>
            <button className="w-full bg-primary text-gray-900 dark:text-gray-200 rounded-lg py-2 transition hover:opacity-90">
              {editingId ? "Update" : "Create"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
