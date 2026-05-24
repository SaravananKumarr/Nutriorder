import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend,
  PointElement,
  LineElement,
  ArcElement
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { motion } from 'motion/react';
import { Flame, Target, Trophy, TrendingUp } from 'lucide-react';

ChartJS.register(
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend,
  PointElement,
  LineElement,
  ArcElement
);

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [daily, setDaily] = useState({ calories_consumed: 0, protein_consumed: 0 });
  const [weekly, setWeekly] = useState<any[]>([]);

  // Goals based on fitness_goal
  const goals = {
    'Weight Loss': { cal: 1800, pro: 120 },
    'Muscle Gain': { cal: 2800, pro: 180 },
    'Maintenance': { cal: 2200, pro: 140 }
  };

  const currentGoal = goals[user?.goal as keyof typeof goals] || goals['Maintenance'];

  useEffect(() => {
    const fetchData = async () => {
      if (user) {
        const dailyRes = await axios.get(`/api/nutrition/daily/${user.id}`);
        const weeklyRes = await axios.get(`/api/nutrition/weekly/${user.id}`);
        setDaily(dailyRes.data);
        setWeekly(weeklyRes.data);
      }
    };
    fetchData();
  }, [user]);

  const calProgress = Math.min((daily.calories_consumed / currentGoal.cal) * 100, 100);
  const proProgress = Math.min((daily.protein_consumed / currentGoal.pro) * 100, 100);

  const weeklyData = {
    labels: weekly.map(w => w.date),
    datasets: [
      {
        label: 'Calories',
        data: weekly.map(w => w.calories_consumed),
        backgroundColor: 'rgba(16, 185, 129, 0.6)',
        borderRadius: 8,
      }
    ]
  };

  const proteinData = {
    labels: ['Consumed', 'Remaining'],
    datasets: [
      {
        data: [daily.protein_consumed, Math.max(0, currentGoal.pro - daily.protein_consumed)],
        backgroundColor: ['#10b981', '#f4f4f5'],
        borderWidth: 0,
      }
    ]
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-zinc-900">Hello, {user?.name}!</h1>
        <p className="text-zinc-600">Here's your nutrition overview for today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-orange-100 text-orange-600 rounded-lg"><Flame size={20} /></div>
            <span className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Calories</span>
          </div>
          <div className="text-2xl font-bold text-zinc-900">{daily.calories_consumed} / {currentGoal.cal}</div>
          <div className="mt-4 h-2 bg-zinc-100 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${calProgress}%` }}
              className="h-full bg-orange-500"
            ></motion.div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg"><Target size={20} /></div>
            <span className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Protein</span>
          </div>
          <div className="text-2xl font-bold text-zinc-900">{daily.protein_consumed}g / {currentGoal.pro}g</div>
          <div className="mt-4 h-2 bg-zinc-100 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${proProgress}%` }}
              className="h-full bg-emerald-500"
            ></motion.div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg"><TrendingUp size={20} /></div>
            <span className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Goal</span>
          </div>
          <div className="text-2xl font-bold text-zinc-900">{user?.goal}</div>
          <p className="text-xs text-zinc-500 mt-2">Keep pushing towards your target!</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-100 text-purple-600 rounded-lg"><Trophy size={20} /></div>
            <span className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Status</span>
          </div>
          <div className="text-2xl font-bold text-zinc-900">
            {calProgress >= 100 ? 'Goal Met!' : 'In Progress'}
          </div>
          <p className="text-xs text-zinc-500 mt-2">You're doing great today.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-zinc-200 shadow-sm">
          <h3 className="text-xl font-bold text-zinc-900 mb-6">Weekly Calorie Intake</h3>
          <div className="h-64">
            <Bar data={weeklyData} options={{ maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
          </div>
        </div>
        
        <div className="bg-white p-8 rounded-2xl border border-zinc-200 shadow-sm flex flex-col items-center justify-center">
          <h3 className="text-xl font-bold text-zinc-900 mb-6 w-full">Protein Progress</h3>
          <div className="w-48 h-48 relative">
            <Doughnut data={proteinData} options={{ cutout: '80%', plugins: { legend: { display: false } } }} />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-zinc-900">{Math.round(proProgress)}%</span>
              <span className="text-[10px] text-zinc-500 uppercase font-bold">Protein</span>
            </div>
          </div>
          <div className="mt-6 text-center">
            <p className="text-sm text-zinc-600">
              {daily.protein_consumed >= currentGoal.pro 
                ? "Protein goal achieved!" 
                : `You need ${Math.max(0, currentGoal.pro - daily.protein_consumed).toFixed(1)}g more protein.`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
