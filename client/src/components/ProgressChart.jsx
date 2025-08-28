
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

export default function ProgressChart({ data, title = "Task Progress" }) {
  return (
    <div className="h-64 w-full">
      <div className="text-gray-900 dark:text-gray-100 mb-2 font-medium">{title}</div>
      <ResponsiveContainer width="100%" height="90%">
        <LineChart
          data={data}
          margin={{ top: 20, right: 20, left: 0, bottom: 0 }}
        >
          
          <XAxis
            dataKey="name"
            stroke="#9d174d"
            className="text-gray-700 dark:text-gray-200"
            interval={0} // show all task titles
            angle={-20} // tilt text for better fit
            textAnchor="end"
          />
          <YAxis
            stroke="#9d174d"
            className="text-gray-700 dark:text-gray-200"
            domain={[0, 100]} // progress % scale
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1f2937",
              color: "#fff",
              borderRadius: "8px",
            }}
            itemStyle={{ color: "#f472b6" }}
            formatter={(value, name, props) => [`${value}%`, "Progress"]}
          />
          <Line
            type="monotone"
            dataKey="progress"
            stroke="#f472b6" // pink line
            strokeWidth={3}
            dot={{ r: 5, fill: "#f472b6" }}
            activeDot={{ r: 7 }}
            isAnimationActive={true}
            animationDuration={1500}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
