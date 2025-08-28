import { useEffect, useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import api from '../api/axios';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays, ClipboardList } from 'lucide-react';

export default function CalendarPage() {
  const [tasks, setTasks] = useState([]);
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    (async () => {
      const { data } = await api.get('/api/tasks');
      setTasks(data);
    })();
  }, []);

  const tasksOnDate = tasks.filter(
    (t) => t.dueDate && new Date(t.dueDate).toDateString() === date.toDateString()
  );

  return (
    <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto p-6">
      {/* Calendar Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <CalendarDays className="text-green-600" />
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Calendar</h2>
        </div>
        <Calendar
          value={date}
          onChange={setDate}
          className="rounded-lg  border border-gray-200 dark:border-gray-600 p-2"
        />
      </motion.div>

      {/* Tasks Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <ClipboardList className="text-blue-500" />
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
            Tasks on {date.toDateString()}
          </h2>
        </div>

        <div className="space-y-3">
          <AnimatePresence>
            {tasksOnDate.length ? (
              tasksOnDate.map((t) => (
                <motion.div
                  key={t._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg shadow-sm hover:shadow-md transition"
                >
                  <div className="font-medium text-gray-900 dark:text-gray-100">{t.title}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">{t.description}</div>
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-gray-500 dark:text-gray-400 text-sm mt-6"
              >
                <p>No tasks on this date.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
