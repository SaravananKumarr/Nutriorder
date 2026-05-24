import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { Plus, Info } from 'lucide-react';
import { motion } from 'motion/react';

interface FoodItem {
  food_id: number;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  price: number;
  image_url: string;
}

const FoodMenuPage: React.FC = () => {
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchFoods = async () => {
      const res = await axios.get('/api/food');
      setFoods(res.data);
    };
    fetchFoods();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-4xl font-bold text-zinc-900 tracking-tight">Healthy Menu</h1>
          <p className="text-zinc-600 mt-2">Nutritious meals designed for your fitness goals.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {foods.map((food, index) => (
          <motion.div 
            key={food.food_id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white rounded-2xl overflow-hidden shadow-sm border border-zinc-200 hover:shadow-xl transition-all group"
          >
            <div className="relative h-48 overflow-hidden">
              <img 
                src={food.image_url} 
                alt={food.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-xs font-bold text-zinc-900">
                ${food.price.toFixed(2)}
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold text-zinc-900 mb-2">{food.name}</h3>
              <div className="grid grid-cols-2 gap-2 mb-4">
                <div className="bg-zinc-50 p-2 rounded-lg">
                  <span className="block text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Calories</span>
                  <span className="text-sm font-bold text-zinc-900">{food.calories} kcal</span>
                </div>
                <div className="bg-emerald-50 p-2 rounded-lg">
                  <span className="block text-[10px] uppercase tracking-wider text-emerald-600 font-bold">Protein</span>
                  <span className="text-sm font-bold text-emerald-700">{food.protein}g</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-[11px] text-zinc-500 mb-4 px-1">
                <span>Carbs: {food.carbs}g</span>
                <span>Fat: {food.fat}g</span>
              </div>
              <button 
                onClick={() => addToCart(food)}
                className="w-full bg-zinc-900 text-white py-2.5 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-emerald-600 transition-colors"
              >
                <Plus size={18} /> Add to Cart
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FoodMenuPage;
