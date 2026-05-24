import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Plus, Trash2, Edit, Utensils, DollarSign, Activity } from 'lucide-react';
import { motion } from 'motion/react';

const AdminDashboard: React.FC = () => {
  const [foods, setFoods] = useState<any[]>([]);
  const [newFood, setNewFood] = useState({
    name: '', calories: '', protein: '', carbs: '', fat: '', price: '', image_url: ''
  });

  useEffect(() => {
    fetchFoods();
  }, []);

  const fetchFoods = async () => {
    const res = await axios.get('/api/food');
    setFoods(res.data);
  };

  const handleAddFood = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('/api/admin/food', newFood);
      setNewFood({ name: '', calories: '', protein: '', carbs: '', fat: '', price: '', image_url: '' });
      fetchFoods();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this item?')) {
      await axios.delete(`/api/admin/food/${id}`);
      fetchFoods();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-zinc-900 mb-10">Admin Control Panel</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-3xl border border-zinc-200 shadow-sm sticky top-24">
            <h2 className="text-xl font-bold text-zinc-900 mb-6 flex items-center gap-2">
              <Plus size={20} className="text-emerald-600" /> Add New Food
            </h2>
            <form onSubmit={handleAddFood} className="space-y-4">
              <input 
                type="text" placeholder="Food Name" required
                value={newFood.name} onChange={e => setNewFood({...newFood, name: e.target.value})}
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
              />
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="number" placeholder="Calories" required
                  value={newFood.calories} onChange={e => setNewFood({...newFood, calories: e.target.value})}
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                />
                <input 
                  type="number" placeholder="Protein (g)" required
                  value={newFood.protein} onChange={e => setNewFood({...newFood, protein: e.target.value})}
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="number" placeholder="Carbs (g)" required
                  value={newFood.carbs} onChange={e => setNewFood({...newFood, carbs: e.target.value})}
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                />
                <input 
                  type="number" placeholder="Fat (g)" required
                  value={newFood.fat} onChange={e => setNewFood({...newFood, fat: e.target.value})}
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                />
              </div>
              <input 
                type="number" step="0.01" placeholder="Price ($)" required
                value={newFood.price} onChange={e => setNewFood({...newFood, price: e.target.value})}
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
              />
              <input 
                type="url" placeholder="Image URL" required
                value={newFood.image_url} onChange={e => setNewFood({...newFood, image_url: e.target.value})}
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
              />
              <button type="submit" className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-colors">
                Add Item
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-zinc-100 flex justify-between items-center">
              <h2 className="text-xl font-bold text-zinc-900">Menu Items</h2>
              <span className="text-sm text-zinc-500 font-medium">{foods.length} items total</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-zinc-50 text-[10px] uppercase tracking-widest text-zinc-500 font-bold">
                    <th className="px-6 py-4">Food</th>
                    <th className="px-6 py-4 text-center">Calories</th>
                    <th className="px-6 py-4 text-center">Protein</th>
                    <th className="px-6 py-4 text-center">Price</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {foods.map(food => (
                    <tr key={food.food_id} className="hover:bg-zinc-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={food.image_url} className="w-10 h-10 rounded-lg object-cover" />
                          <span className="font-bold text-zinc-900 text-sm">{food.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center text-sm text-zinc-600">{food.calories}</td>
                      <td className="px-6 py-4 text-center text-sm text-zinc-600">{food.protein}g</td>
                      <td className="px-6 py-4 text-center text-sm font-bold text-emerald-600">${food.price.toFixed(2)}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button className="p-2 text-zinc-400 hover:text-zinc-600 transition-colors"><Edit size={16} /></button>
                          <button onClick={() => handleDelete(food.food_id)} className="p-2 text-zinc-400 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
