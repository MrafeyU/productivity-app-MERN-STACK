
import { useEffect, useState } from 'react';
import api from '../api/axios';
import CardStat from '../components/CardStat';
import ProgressChart from '../components/ProgressChart';
import DonutGoals from '../components/DonutGoals';
import CalendarWidget from '../components/CalendarWidget';
import TaskList from '../components/TaskList';
import Reminders from '../components/Reminders';
import Meetings from '../components/Meetings';
import { useAuth } from '../context/AuthContext';
import { 
  CheckCircle2, 
  Clock, 
  Lock, 
  Plus 
} from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [goals, setGoals] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
useEffect(() => {
  if (!user) return;

  const loadDashboard = async () => {
    setLoading(true);
    await Promise.all([
      fetchData("api/tasks", setTasks),
      fetchData("api/goals", setGoals),
      fetchData("api/reminders", setReminders),
      fetchData("api/meetings", setMeetings),
    ]);
    setLoading(false);
  };

  loadDashboard();
}, [user]);

// fetch wrapper
const fetchData = async (endpoint, setter) => {
  try {
    const { data } = await api.get(`/${endpoint}`);
    setter(data);
  } catch (err) {
    // Handle API errors silently in production
    if (process.env.NODE_ENV === 'development') {
      console.error(`❌ Error fetching ${endpoint}:`, err.response?.data || err.message);
    }
  }
};

  // compute task stats
  const stats = {
    completed: tasks.filter(t => t.status === 'completed').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    closed: tasks.filter(t => t.status === 'closed').length,
    newTask: tasks.filter(t => t.status === 'pending').length,
  };
  // prepare data for progress chart
const chartData = tasks.map((t) => ({
  name: t.title,            // Task title on Y-axis
  progress: t.progress || 0, // X-axis value
  status: t.status,          // Optional: color by status
  dueDate: t.dueDate,        // Optional: tooltip info
}));


  // Donut chart: goals progress
  const goalsData = goals.map(g => ({
    name: g.title,
    value: g.progress || 0
  }));

  return (
    <div className="space-y-6 ">
      <h1 className="text-2xl font-semibold dark:text-gray-200">Overview</h1>

      {/* Top Row: Stats + Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-soft p-6 transition-colors duration-300">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <CardStat 
              color="success" 
              title="Completed Task" 
              value={String(stats.completed)} 
              icon={<CheckCircle2 className="w-5 h-5 text-white" />} 
            />
            <CardStat 
              color="warning" 
              title="In Progress Task" 
              value={String(stats.inProgress)} 
              icon={<Clock className="w-5 h-5 text-white" />} 
            />
            <CardStat 
              color="info" 
              title="Closed Task" 
              value={String(stats.closed)} 
              icon={<Lock className="w-5 h-5 text-white" />} 
            />
            <CardStat 
              color="purple" 
              title="New Task" 
              value={String(stats.newTask)} 
              icon={<Plus className="w-5 h-5 text-white" />} 
            />
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-soft p-6 transition-colors duration-300">
          <ProgressChart data={chartData} title= {goalsData.name}/>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
        {/* Left: TaskList + Reminders */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-soft p-6 transition-colors duration-300">
            <TaskList tasks={tasks.slice(0, 5)} onEdit={() => {}} onDelete={() => {}} />
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-soft p-6 transition-colors duration-300">
            <Reminders reminders={reminders} />
          </div>
        </div>

        {/* Right: DonutGoals + Calendar/Meetings */}
        <div className="lg:col-span-3 space-y-6">
          
            <DonutGoals data={goals} />
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-soft p-6 transition-colors duration-300">
            <CalendarWidget />
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-soft p-6 transition-colors duration-300">
            <Meetings items={meetings} />
          </div>
        </div>
      </div>
    </div>
  );
}






