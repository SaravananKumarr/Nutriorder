import React, { createContext, useContext, useState, useEffect } from 'react';

interface FoodItem {
  food_id: number;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  price: number;
  image_url: string;
  quantity?: number;
}

interface CartContextType {
  cart: FoodItem[];
  addToCart: (item: FoodItem) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  totalPrice: number;
  totalCalories: number;
  totalProtein: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<FoodItem[]>([]);

  const addToCart = (item: FoodItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.food_id === item.food_id);
      if (existing) {
        return prev.map(i => i.food_id === item.food_id ? { ...i, quantity: (i.quantity || 1) + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(i => i.food_id !== id));
  };

  const clearCart = () => setCart([]);

  const totalPrice = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
  const totalCalories = cart.reduce((sum, item) => sum + item.calories * (item.quantity || 1), 0);
  const totalProtein = cart.reduce((sum, item) => sum + item.protein * (item.quantity || 1), 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, totalPrice, totalCalories, totalProtein }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
