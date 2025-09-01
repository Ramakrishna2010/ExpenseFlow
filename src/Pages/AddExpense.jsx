import React, { useState, useEffect } from "react";
import { base44 } from "../api/base44Client";
import { motion } from "framer-motion";
import { ArrowLeft, Save } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "../utils";

import ExpenseForm from "../Components/expenses/ExpenseForm";
import QuickActions from "../Components/expenses/QuickActions";

export default function AddExpense() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [recentExpenses, setRecentExpenses] = useState([]);

  useEffect(() => {
    loadCategories();
    loadRecentExpenses();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await base44.entities.Category.filter({ is_active: true });
      setCategories(data);
    } catch (error) {
      console.error("Error loading categories:", error);
    }
  };

  const loadRecentExpenses = async () => {
    try {
      const data = await base44.entities.Expense.list("-created_date", 3);
      setRecentExpenses(data);
    } catch (error) {
      console.error("Error loading recent expenses:", error);
    }
  };

  const handleSaveExpense = async (expenseData) => {
    setIsLoading(true);
    try {
      await base44.entities.Expense.create(expenseData);
      navigate(createPageUrl("Dashboard"));
    } catch (error) {
      console.error("Error saving expense:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickExpense = async (quickExpenseData) => {
    await handleSaveExpense(quickExpenseData);
  };

  return (
    <div className="p-4 md:p-8 space-y-6 pb-24 md:pb-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate(createPageUrl("Dashboard"))}
          className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/80 backdrop-blur-sm border border-white/20 hover:bg-white/90 transition-all duration-200"
        >
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </motion.button>
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Add Expense</h1>
          <p className="text-slate-600 mt-1">Record your spending quickly and easily</p>
        </div>
      </div>

      {/* Quick Actions */}
      <QuickActions 
        categories={categories} 
        onQuickExpense={handleQuickExpense}
        isLoading={isLoading}
      />

      {/* Main Form */}
      <ExpenseForm
        categories={categories}
        onSave={handleSaveExpense}
        isLoading={isLoading}
        recentExpenses={recentExpenses}
      />
    </div>
  );
}