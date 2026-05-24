import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { motion } from 'motion/react';
import { Settings, Bell, Clock, Shield, User as UserIcon } from 'lucide-react';

const ProfilePage: React.FC = () => {
  const { user } = useAuth();
  const [autoOrder, setAutoOrder] = useState({ enabled: false, breakfast_time: '07:30' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchSettings = async () => {
      if (user) {
        const res = await axios.get(`/api/settings/auto-order/${user.id}`);
        setAutoOrder({ enabled: res.data.enabled === 1, breakfast_time: res.data.breakfast_time || '07:30' });
      }
    };
    fetchSettings();
  }, [user]);

  const handleSaveSettings = async () => {
    setSaving(true);
    try {
      await axios.post('/api/settings/auto-order', {
        userId: user?.id,
        ...autoOrder
      });
      alert('Settings saved successfully!');
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex items-center gap-6 mb-12">
        <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-3xl flex items-center justify-center">
          <UserIcon size={48} />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">{user?.name}</h1>
          <p className="text-zinc-500">{user?.email}</p>
          <div className="mt-2 inline-block bg-emerald-50 text-emerald-600 text-xs font-bold px-3 py-1 rounded-full border border-emerald-100">
            {user?.goal}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-zinc-200 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-zinc-100 text-zinc-600 rounded-lg"><Clock size={20} /></div>
            <h2 className="text-xl font-bold text-zinc-900">Auto Breakfast</h2>
          </div>
          <p className="text-sm text-zinc-500 mb-6">Automatically place an order for a high-protein breakfast at your preferred time.</p>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="font-medium text-zinc-700">Enable Auto-Order</span>
              <button 
                onClick={() => setAutoOrder({...autoOrder, enabled: !autoOrder.enabled})}
                className={`w-12 h-6 rounded-full transition-colors relative ${autoOrder.enabled ? 'bg-emerald-600' : 'bg-zinc-200'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${autoOrder.enabled ? 'left-7' : 'left-1'}`}></div>
              </button>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-2">Breakfast Time</label>
              <input 
                type="time" 
                value={autoOrder.breakfast_time}
                onChange={(e) => setAutoOrder({...autoOrder, breakfast_time: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            <button 
              onClick={handleSaveSettings}
              disabled={saving}
              className="w-full bg-zinc-900 text-white py-3 rounded-xl font-bold hover:bg-emerald-600 transition-colors disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Settings'}
            </button>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-zinc-200 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-zinc-100 text-zinc-600 rounded-lg"><Shield size={20} /></div>
            <h2 className="text-xl font-bold text-zinc-900">Account Security</h2>
          </div>
          <div className="space-y-4">
            <button className="w-full text-left px-4 py-3 rounded-xl border border-zinc-100 hover:bg-zinc-50 transition-colors flex items-center justify-between group">
              <span className="text-sm font-medium text-zinc-700">Change Password</span>
              <Settings size={16} className="text-zinc-400 group-hover:text-zinc-600" />
            </button>
            <button className="w-full text-left px-4 py-3 rounded-xl border border-zinc-100 hover:bg-zinc-50 transition-colors flex items-center justify-between group">
              <span className="text-sm font-medium text-zinc-700">Notification Preferences</span>
              <Bell size={16} className="text-zinc-400 group-hover:text-zinc-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
