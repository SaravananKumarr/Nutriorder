import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const CartPage: React.FC = () => {
  const { cart, removeFromCart, clearCart, totalPrice, totalCalories, totalProtein } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isOrdering, setIsOrdering] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const handlePlaceOrder = async () => {
    if (!user) return navigate('/login');
    setIsOrdering(true);
    try {
      await axios.post('/api/orders', {
        userId: user.id,
        items: cart,
        totalCalories,
        totalProtein,
        totalPrice
      });
      setOrderSuccess(true);
      clearCart();
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (err) {
      console.error(err);
      setIsOrdering(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center p-4">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={48} />
          </div>
          <h2 className="text-3xl font-bold text-zinc-900 mb-2">Order Placed!</h2>
          <p className="text-zinc-600">Your nutrition log has been updated.</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-zinc-900 mb-8">Your Cart</h1>
      
      {cart.length === 0 ? (
        <div className="text-center py-20 bg-zinc-50 rounded-3xl border-2 border-dashed border-zinc-200">
          <ShoppingBag size={48} className="mx-auto text-zinc-300 mb-4" />
          <p className="text-zinc-500 text-lg">Your cart is empty.</p>
          <button 
            onClick={() => navigate('/menu')}
            className="mt-4 text-emerald-600 font-bold hover:underline"
          >
            Browse Menu
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {cart.map(item => (
                <motion.div 
                  key={item.food_id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white p-4 rounded-2xl border border-zinc-200 flex items-center gap-4"
                >
                  <img src={item.image_url} alt={item.name} className="w-20 h-20 rounded-xl object-cover" />
                  <div className="flex-1">
                    <h3 className="font-bold text-zinc-900">{item.name}</h3>
                    <p className="text-sm text-zinc-500">{item.calories} kcal | {item.protein}g protein</p>
                    <p className="text-emerald-600 font-bold mt-1">${item.price.toFixed(2)} x {item.quantity}</p>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.food_id)}
                    className="p-2 text-zinc-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm h-fit sticky top-24">
            <h3 className="text-xl font-bold text-zinc-900 mb-6">Order Summary</h3>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-zinc-600">
                <span>Total Calories</span>
                <span className="font-bold text-zinc-900">{totalCalories} kcal</span>
              </div>
              <div className="flex justify-between text-zinc-600">
                <span>Total Protein</span>
                <span className="font-bold text-zinc-900">{totalProtein}g</span>
              </div>
              <div className="border-t border-zinc-100 pt-3 flex justify-between text-lg font-bold text-zinc-900">
                <span>Total Price</span>
                <span className="text-emerald-600">${totalPrice.toFixed(2)}</span>
              </div>
            </div>
            <button 
              onClick={handlePlaceOrder}
              disabled={isOrdering}
              className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold hover:bg-emerald-700 transition-colors disabled:opacity-50"
            >
              {isOrdering ? 'Processing...' : 'Place Order'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
