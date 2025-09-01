import React, { useState, useEffect } from "react";
import { base44 } from "../api/base44Client";
import { format, startOfMonth, endOfMonth, subMonths } from "date-fns";
import { motion } from "framer-motion";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Calendar,
  CreditCard,
  Wallet,
  ArrowUpRight,
  Plus
} from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";

import StatsCard from "../Components/dashboard/StatsCard";
import RecentExpenses from "../Components/dashboard/RecentExpenses";
import MonthlyChart from "../Components/dashboard/MonthlyChart";
import CategoryBreakdown from "../Components/dashboard/CategoryBreakdown";

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [expenseData, categoryData] = await Promise.all([
        base44.entities.Expense.list("-date", 100),
        base44.entities.Category.list()
      ]);
      setExpenses(expenseData);
      setCategories(categoryData);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const currentMonth = startOfMonth(new Date());
  const previousMonth = startOfMonth(subMonths(new Date(), 1));

  const currentMonthExpenses = expenses.filter(expense => 
    new Date(expense.date) >= currentMonth && new Date(expense.date) <= endOfMonth(new Date())
  );

  const previousMonthExpenses = expenses.filter(expense => 
    new Date(expense.date) >= previousMonth && new Date(expense.date) <= endOfMonth(subMonths(new Date(), 1))
  );

  const currentMonthTotal = currentMonthExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const previousMonthTotal = previousMonthExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const monthlyChange = previousMonthTotal > 0 ? ((currentMonthTotal - previousMonthTotal) / previousMonthTotal) * 100 : 0;

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const averageExpense = expenses.length > 0 ? totalExpenses / expenses.length : 0;

  const cashExpenses = expenses.filter(e => e.payment_method === 'cash').reduce((sum, e) => sum + e.amount, 0);
  const onlineExpenses = totalExpenses - cashExpenses;

  return (
    <div className="p-4 md:p-8 space-y-8 pb-24 md:pb-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-600 mt-1">Track your spending and stay on budget</p>
        </div>
        <Link to={createPageUrl("AddExpense")}>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-emerald-600 text-white px-6 py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <Plus className="w-5 h-5" />
            Add Expense
          </motion.button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatsCard
          title="This Month"
          value={`$${currentMonthTotal.toFixed(2)}`}
          change={`${monthlyChange >= 0 ? '+' : ''}${monthlyChange.toFixed(1)}%`}
          changeType={monthlyChange >= 0 ? 'increase' : 'decrease'}
          icon={Calendar}
          gradient="from-blue-500 to-blue-600"
        />
        <StatsCard
          title="Total Expenses"
          value={`$${totalExpenses.toFixed(2)}`}
          subtitle={`${expenses.length} transactions`}
          icon={DollarSign}
          gradient="from-emerald-500 to-emerald-600"
        />
        <StatsCard
          title="Average Expense"
          value={`$${averageExpense.toFixed(2)}`}
          subtitle="Per transaction"
          icon={TrendingUp}
          gradient="from-purple-500 to-purple-600"
        />
        <StatsCard
          title="Payment Split"
          value={`${((onlineExpenses / totalExpenses) * 100 || 0).toFixed(0)}%`}
          subtitle="Online payments"
          icon={CreditCard}
          gradient="from-orange-500 to-orange-600"
        />
      </div>

      {/* Charts Section */}
      <div className="grid lg:grid-cols-2 gap-6">
        <MonthlyChart expenses={expenses} />
        <CategoryBreakdown expenses={expenses} categories={categories} />
      </div>

      {/* Recent Expenses */}
      <RecentExpenses 
        expenses={currentMonthExpenses.slice(0, 5)} 
        categories={categories}
        isLoading={isLoading}
      />
    </div>
  );
}