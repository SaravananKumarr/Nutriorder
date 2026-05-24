import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { motion } from 'motion/react';
import { Sparkles, Utensils, Coffee, Sun, Moon, Apple } from 'lucide-react';

const MealSuggestionsPage: React.FC = () => {
  const { user } = useAuth();
  const [daily, setDaily] = useState({ calories_consumed: 0, protein_consumed: 0 });
  const [foods, setFoods] = useState<any[]>([]);

  const goals = {
    'Weight Loss': { cal: 1800, pro: 120 },
    'Muscle Gain': { cal: 2800, pro: 180 },
    'Maintenance': { cal: 2200, pro: 140 }
  };

  const currentGoal = goals[user?.goal as keyof typeof goals] || goals['Maintenance'];

  useEffect(() => {
    const fetchData = async () => {
      if (user) {
        const [dailyRes, foodsRes] = await Promise.all([
          axios.get(`/api/nutrition/daily/${user.id}`),
          axios.get('/api/food')
        ]);
        setDaily(dailyRes.data);
        setFoods(foodsRes.data);
      }
    };
    fetchData();
  }, [user]);

  const remainingCal = Math.max(0, currentGoal.cal - daily.calories_consumed);
  const remainingPro = Math.max(0, currentGoal.pro - daily.protein_consumed);

  const getSuggestions = (type: string) => {
    if (remainingCal <= 0) return [];
    
    // Simple logic for suggestions
    return foods.filter(f => {
      if (type === 'high-protein') return f.protein > 25;
      if (type === 'low-cal') return f.calories < 350;
      return f.calories < remainingCal;
    }).slice(0, 3);
  };

  const mealTimes = [
    { name: 'Breakfast', icon: <Coffee size={20} />, time: 'Morning', color: 'bg-orange-100 text-orange-600' },
    { name: 'Lunch', icon: <Sun size={20} />, time: 'Afternoon', color: 'bg-yellow-100 text-yellow-600' },
    { name: 'Snacks', icon: <Apple size={20} />, time: 'Evening', color: 'bg-emerald-100 text-emerald-600' },
    { name: 'Dinner', icon: <Moon size={20} />, time: 'Night', color: 'bg-indigo-100 text-indigo-600' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-emerald-600 rounded-3xl p-8 mb-12 text-white shadow-xl shadow-emerald-100">
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="animate-pulse" />
          <h1 className="text-3xl font-bold">Smart Meal Suggestions</h1>
        </div>
        <p className="text-emerald-50 opacity-90 text-lg max-w-2xl">
          Based on your daily goal, you still need <span className="font-bold">{remainingCal} kcal</span> and <span className="font-bold">{remainingPro.toFixed(1)}g protein</span>.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {mealTimes.map((meal, idx) => (
          <motion.div 
            key={meal.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm"
          >
            <div className={`w-12 h-12 ${meal.color} rounded-xl flex items-center justify-center mb-4`}>
              {meal.icon}
            </div>
            <h3 className="text-xl font-bold text-zinc-900 mb-1">{meal.name}</h3>
            <p className="text-sm text-zinc-500 mb-4">{meal.time} recommendations</p>
            <div className="space-y-3">
              {getSuggestions(meal.name === 'Snacks' ? 'low-cal' : 'high-protein').map(food => (
                <div key={food.food_id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-50 transition-colors cursor-pointer">
                  <img src={food.image_url} className="w-10 h-10 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-zinc-900 truncate">{food.name}</p>
                    <p className="text-[10px] text-zinc-500">{food.calories} kcal | {food.protein}g P</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-zinc-900 rounded-3xl p-8 text-white">
        <h2 className="text-2xl font-bold mb-6">Nutrition Tips for You</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">1</div>
            <p className="text-zinc-400">Prioritize protein in your first meal to stay full longer and support muscle maintenance.</p>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">2</div>
            <p className="text-zinc-400">If you're low on calories, focus on high-volume foods like leafy greens and berries.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MealSuggestionsPage;
