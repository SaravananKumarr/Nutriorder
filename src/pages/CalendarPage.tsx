import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay } from 'date-fns';
import { ChevronLeft, ChevronRight, Utensils } from 'lucide-react';
import { motion } from 'motion/react';

const CalendarPage: React.FC = () => {
  const { user } = useAuth();
  const [logs, setLogs] = useState<any[]>([]);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  useEffect(() => {
    const fetchLogs = async () => {
      if (user) {
        const res = await axios.get(`/api/nutrition/calendar/${user.id}`);
        setLogs(res.data);
      }
    };
    fetchLogs();
  }, [user]);

  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth)
  });

  const nextMonth = () => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() + 1)));
  const prevMonth = () => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() - 1)));

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-3xl font-bold text-zinc-900">Nutrition Calendar</h1>
        <div className="flex items-center gap-4 bg-white border border-zinc-200 rounded-xl p-2">
          <button onClick={prevMonth} className="p-2 hover:bg-zinc-50 rounded-lg transition-colors"><ChevronLeft size={20} /></button>
          <span className="font-bold text-zinc-900 min-w-[120px] text-center">{format(currentMonth, 'MMMM yyyy')}</span>
          <button onClick={nextMonth} className="p-2 hover:bg-zinc-50 rounded-lg transition-colors"><ChevronRight size={20} /></button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-px bg-zinc-200 border border-zinc-200 rounded-2xl overflow-hidden shadow-sm">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="bg-zinc-50 p-4 text-center text-xs font-bold text-zinc-500 uppercase tracking-widest">
            {day}
          </div>
        ))}
        {days.map((day, idx) => {
          const log = logs.find(l => isSameDay(new Date(l.date), day));
          return (
            <motion.div 
              key={day.toString()}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: idx * 0.01 }}
              className="bg-white min-h-[140px] p-4 group hover:bg-zinc-50 transition-colors"
            >
              <span className={`text-sm font-bold ${isSameDay(day, new Date()) ? 'bg-emerald-600 text-white w-7 h-7 flex items-center justify-center rounded-full' : 'text-zinc-400'}`}>
                {format(day, 'd')}
              </span>
              {log && (
                <div className="mt-3 space-y-2">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded-md w-fit">
                    {log.calories_consumed} kcal
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md w-fit">
                    {log.protein_consumed}g P
                  </div>
                  {log.meals && (
                    <div className="mt-2 pt-2 border-t border-zinc-100">
                      <p className="text-[9px] text-zinc-400 uppercase font-bold mb-1">Meals</p>
                      <div className="flex flex-wrap gap-1">
                        {log.meals.split(',').slice(0, 2).map((m: string, i: number) => (
                          <span key={i} className="text-[9px] text-zinc-600 bg-zinc-100 px-1.5 py-0.5 rounded truncate max-w-full">
                            {m}
                          </span>
                        ))}
                        {log.meals.split(',').length > 2 && <span className="text-[9px] text-zinc-400">+{log.meals.split(',').length - 2} more</span>}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarPage;
