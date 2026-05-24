import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingCart, User, LogOut, LayoutDashboard, Utensils, Calendar, Sparkles } from 'lucide-react';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white border-b border-zinc-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-emerald-600 tracking-tight">
              NutriOrder
            </Link>
            {user && (
              <div className="hidden md:ml-8 md:flex md:space-x-6">
                <Link to="/dashboard" className="text-zinc-600 hover:text-emerald-600 flex items-center gap-1.5 text-sm font-medium">
                  <LayoutDashboard size={18} /> Dashboard
                </Link>
                <Link to="/menu" className="text-zinc-600 hover:text-emerald-600 flex items-center gap-1.5 text-sm font-medium">
                  <Utensils size={18} /> Menu
                </Link>
                <Link to="/suggestions" className="text-zinc-600 hover:text-emerald-600 flex items-center gap-1.5 text-sm font-medium">
                  <Sparkles size={18} /> Suggestions
                </Link>
                <Link to="/calendar" className="text-zinc-600 hover:text-emerald-600 flex items-center gap-1.5 text-sm font-medium">
                  <Calendar size={18} /> Calendar
                </Link>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Link to="/cart" className="relative p-2 text-zinc-600 hover:text-emerald-600 transition-colors">
                  <ShoppingCart size={22} />
                  {cart.length > 0 && (
                    <span className="absolute top-0 right-0 bg-emerald-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                      {cart.length}
                    </span>
                  )}
                </Link>
                <Link to="/profile" className="p-2 text-zinc-600 hover:text-emerald-600 transition-colors">
                  <User size={22} />
                </Link>
                <button onClick={handleLogout} className="p-2 text-zinc-600 hover:text-red-600 transition-colors">
                  <LogOut size={22} />
                </button>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <Link to="/login" className="text-sm font-medium text-zinc-600 hover:text-emerald-600">Login</Link>
                <Link to="/signup" className="text-sm font-medium bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors">Sign Up</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
