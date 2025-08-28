
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function TaskList({ tasks, onDelete }) {
  const navigate = useNavigate();

  const statusColor = (s) => ({
    'in-progress': 'text-yellow-600',
    'completed': 'text-green-600',
    'closed': 'text-blue-600',
    'pending': 'text-gray-500'
  }[s] || 'text-gray-500');

  const barColor = (s) => ({
    'in-progress': 'bg-yellow-500',
    'completed': 'bg-green-500',
    'closed': 'bg-blue-500',
    'pending': 'bg-gray-400'
  }[s] || 'bg-gray-400');

  return (
    <motion.div
      className="bg-white dark:bg-gray-700 rounded-2xl shadow-soft p-6 transition-colors duration-300 overflow-x-auto"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="text-gray-900 dark:text-gray-100 font-semibold">Task List</div>
        <button
          className="text-primary text-sm px-3 py-1 border border-primary rounded-lg hover:bg-primary hover:text-white transition"
          onClick={() => navigate('/tasks')}
        >
          + Task
        </button>
      </div>

      <div className="divide-y min-w-[600px] md:min-w-full">
        {tasks.map((t) => (
          <motion.div
            key={t._id}
            className="py-3 grid grid-cols-[1.5fr_1fr_1fr_1fr_auto] items-center gap-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-gray-900 dark:text-gray-100 truncate">{t.title}</div>
            <div className="text-muted truncate">{t.assignedBy || '—'}</div>
            <div className={statusColor(t.status)}>{t.status.replace('-', ' ')}</div>
            <div className="flex items-center gap-3">
              <div className="w-full max-w-[120px] h-2 bg-bg dark:bg-gray-600 rounded-full overflow-hidden">
                <div
                  className={`h-full ${barColor(t.status)}`}
                  style={{ width: `${t.progress || 0}%` }}
                />
              </div>
              <span className="text-muted text-sm">{t.progress || 0}%</span>
            </div>
            <div className="flex gap-2 justify-end">
              <button
                className="px-3 py-1 bg-bg rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition"
                onClick={() => navigate(`/tasks`)}
              >
                Edit
              </button>
              <button
                className="px-3 py-1 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition"
                onClick={() => onDelete(t._id)}
              >
                •••
              </button>
            </div>
          </motion.div>
        ))}
        {!tasks.length && (
          <div className="text-center py-4 text-gray-500 dark:text-gray-400">
            No tasks found.
          </div>
        )}
      </div>
    </motion.div>
  );
}
