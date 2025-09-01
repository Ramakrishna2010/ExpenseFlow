import React, { useState, useEffect } from "react";
import { base44 } from "../api/base44Client";
import { format, subMonths, startOfMonth, endOfMonth } from "date-fns";
import { motion } from "framer-motion";
import { Calendar, TrendingUp, Filter } from "lucide-react";

import MonthSelector from "../Components/analytics/MonthSelector";
import CategoryPieChart from "../Components/analytics/CategoryPieChart";
import MonthlyComparisonChart from "../Components/analytics/MonthlyComparisonChart";
import PaymentMethodChart from "../Components/analytics/PaymentMethodChart";
import ExpenseInsights from "../Components/analytics/ExpenseInsights";

export default function Analytics() {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState(new Date());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [expenseData, categoryData] = await Promise.all([
        base44.entities.Expense.list("-date", 500),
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

  const filteredExpenses = expenses.filter(expense => {
    const expenseDate = new Date(expense.date);
    const monthStart = startOfMonth(selectedMonth);
    const monthEnd = endOfMonth(selectedMonth);
    return expenseDate >= monthStart && expenseDate <= monthEnd;
  });

  const monthlyTotal = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div className="p-4 md:p-8 space-y-8 pb-24 md:pb-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Analytics</h1>
          <p className="text-slate-600 mt-1">Insights into your spending patterns</p>
        </div>
        <MonthSelector selectedMonth={selectedMonth} onMonthChange={setSelectedMonth} />
      </div>

      {/* Summary Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-blue-600 via-blue-700 to-emerald-600 rounded-2xl p-6 text-white"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium opacity-90">
              {format(selectedMonth, "MMMM yyyy")} Expenses
            </h3>
            <p className="text-3xl font-bold mt-2">${monthlyTotal.toFixed(2)}</p>
            <p className="text-sm opacity-80 mt-1">
              {filteredExpenses.length} transactions
            </p>
          </div>
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
            <TrendingUp className="w-8 h-8" />
          </div>
        </div>
      </motion.div>

      {/* Charts Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        <CategoryPieChart 
          expenses={filteredExpenses} 
          categories={categories}
          isLoading={isLoading}
        />
        <PaymentMethodChart 
          expenses={filteredExpenses}
          isLoading={isLoading}
        />
      </div>

      {/* Additional Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <MonthlyComparisonChart 
          expenses={expenses}
          selectedMonth={selectedMonth}
          isLoading={isLoading}
        />
        <ExpenseInsights 
          expenses={filteredExpenses}
          categories={categories}
        />
      </div>
    </div>
  );
}