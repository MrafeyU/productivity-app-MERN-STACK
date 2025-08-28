import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function Reminders({ reminders }) {
  const navigate = useNavigate();

  return (
    <motion.div
      className="bg-white dark:bg-gray-700 rounded-2xl shadow-soft p-6 transition-colors duration-300 overflow-x-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="text-gray-900 dark:text-gray-100 font-semibold">Reminders</div>
        <button
          className="text-primary text-sm px-3 py-1 border border-primary rounded-lg hover:bg-primary hover:text-white transition"
          onClick={() => navigate('/reminders')}
        >
          + Reminder
        </button>
      </div>

      <div className="divide-y min-w-[500px] md:min-w-full">
        {reminders.map((r, i) => (
          <motion.div
            key={i}
            className="py-3 grid grid-cols-[1.5fr_1fr_1fr_auto] items-center gap-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
          >
            <div className="text-gray-900 dark:text-gray-100 truncate">{r.name}</div>
            <div className="text-muted truncate">{r.date}</div>
            <div className="text-yellow-600">Pending</div>
            <div className="text-muted hover:text-red-600 cursor-pointer transition">•••</div>
          </motion.div>
        ))}
        {!reminders.length && (
          <div className="text-center py-4 text-gray-500 dark:text-gray-400">
            No reminders found.
          </div>
        )}
      </div>
    </motion.div>
  );
}
