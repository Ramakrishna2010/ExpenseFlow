import React from "react";
import { motion } from "framer-motion";
import { Zap, Coffee, Utensils, ShoppingBag, Car, Heart } from "lucide-react";

export default function QuickActions({ categories, onQuickExpense, isLoading }) {
  const quickActions = [
    { amount: 5, label: "Coffee", icon: Coffee, color: "bg-orange-500" },
    { amount: 15, label: "Lunch", icon: Utensils, color: "bg-red-500" },
    { amount: 25, label: "Shopping", icon: ShoppingBag, color: "bg-pink-500" },
    { amount: 50, label: "Transport", icon: Car, color: "bg-blue-500" },
    { amount: 100, label: "Healthcare", icon: Heart, color: "bg-green-500" },
  ];

  const handleQuickExpense = (action) => {
    if (categories.length === 0) return;
    
    // Find a suitable category based on the action label
    let categoryId = categories[0].id;
    if (action.label === "Coffee" || action.label === "Lunch") {
      const foodCategory = categories.find(cat => 
        cat.name.toLowerCase().includes('food') || 
        cat.name.toLowerCase().includes('dining')
      );
      if (foodCategory) categoryId = foodCategory.id;
    } else if (action.label === "Shopping") {
      const shoppingCategory = categories.find(cat => 
        cat.name.toLowerCase().includes('shopping')
      );
      if (shoppingCategory) categoryId = shoppingCategory.id;
    } else if (action.label === "Transport") {
      const transportCategory = categories.find(cat => 
        cat.name.toLowerCase().includes('transport')
      );
      if (transportCategory) categoryId = transportCategory.id;
    } else if (action.label === "Healthcare") {
      const healthCategory = categories.find(cat => 
        cat.name.toLowerCase().includes('health')
      );
      if (healthCategory) categoryId = healthCategory.id;
    }

    const expenseData = {
      amount: action.amount,
      description: action.label,
      category_id: categoryId,
      payment_method: "cash",
      date: new Date().toISOString().split('T')[0],
      notes: `Quick expense: ${action.label}`,
      location: ""
    };

    onQuickExpense(expenseData);
  };

  if (categories.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-sm border border-white/20"
    >
      <div className="flex items-center gap-2 mb-4">
        <Zap className="w-5 h-5 text-yellow-500" />
        <h3 className="text-lg font-semibold text-slate-900">Quick Actions</h3>
      </div>
      
      <p className="text-slate-600 text-sm mb-4">
        Tap to quickly add common expenses
      </p>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {quickActions.map((action, index) => (
          <motion.button
            key={action.label}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleQuickExpense(action)}
            disabled={isLoading}
            className={`flex flex-col items-center justify-center p-4 rounded-xl text-white transition-all duration-200 hover:shadow-lg ${
              action.color
            } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <action.icon className="w-6 h-6 mb-2" />
            <span className="text-sm font-medium">${action.amount}</span>
            <span className="text-xs opacity-90">{action.label}</span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}