import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Zap, TrendingUp, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-bold text-zinc-900 tracking-tight mb-6"
            >
              Order Smart. <br />
              <span className="text-emerald-600">Eat Better.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-zinc-600 max-w-2xl mx-auto mb-10"
            >
              The ultimate food ordering app that tracks your nutrition automatically. 
              Reach your fitness goals with data-driven meal suggestions.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row justify-center gap-4"
            >
              <Link to="/signup" className="bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-emerald-700 transition-all flex items-center justify-center gap-2">
                Get Started <ArrowRight size={20} />
              </Link>
              <Link to="/menu" className="bg-white border border-zinc-200 text-zinc-900 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-zinc-50 transition-all flex items-center justify-center gap-2">
                View Menu <ShoppingBag size={20} />
              </Link>
            </motion.div>
          </div>
        </div>
        
        {/* Background Decoration */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-0 opacity-10 pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 bg-emerald-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-200 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <Zap size={24} />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 mb-3">Auto Tracking</h3>
              <p className="text-zinc-600">Every order you place is automatically logged into your nutrition dashboard. No manual entry needed.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp size={24} />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 mb-3">Goal Oriented</h3>
              <p className="text-zinc-600">Set your fitness goals—Weight Loss, Muscle Gain, or Maintenance—and we'll help you stay on track.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 mb-3">Smart Suggestions</h3>
              <p className="text-zinc-600">Receive personalized meal recommendations based on your remaining daily calorie and protein needs.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
