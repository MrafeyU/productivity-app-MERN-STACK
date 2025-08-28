
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { motion } from 'framer-motion';

export default function DonutGoals({ data, title }) {
  const COLORS = ['#6756FF', '#F7C948', '#4FB3F6', '#B45FF6'];

  return (
    <motion.div
      className="bg-white dark:bg-gray-700 rounded-2xl shadow-soft p-6 transition-colors duration-300 flex flex-col gap-4"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {/* Title */}
      <div className="w-full text-center mb-2">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          {title || 'Your Goals'}
        </h2>
      </div>

      {/* Chart + Labels */}
      <div className="flex items-center gap-6">
        {/* Chart */}
        <div className="w-42 h-42 md:w-28 md:h-28">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                innerRadius={25}
                outerRadius={45}
                paddingAngle={3}
                dataKey="value"
                isAnimationActive={true}
                animationDuration={1200}
              >
                {data.map((entry, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ borderRadius: "10px", background: "#fff" }} 
                labelStyle={{ color: "#333" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Labels */}
        {/* Labels */}
<div className="flex flex-col justify-center gap-2 text-right">
  {data.map((entry, i) => (
    <div key={i} className="flex items-center justify-end gap-2">
      <span
        className="w-3 h-3 rounded-full"
        style={{ backgroundColor: COLORS[i % COLORS.length] }}
      ></span>
      <span className="text-gray-900 dark:text-gray-100">{entry.name}</span>
      <span className="text-gray-500 dark:text-gray-300">{entry.value}%</span>
    </div>
  ))}
</div>
      </div>
    </motion.div>
  );
}
