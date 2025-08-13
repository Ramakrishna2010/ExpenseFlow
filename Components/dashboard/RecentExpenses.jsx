import React from "react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { ArrowUpRight, CreditCard, Banknote } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function RecentExpenses({ expenses, categories, isLoading }) {
  const getCategoryById = (categoryId) => {
    return categories.find(cat => cat.id === categoryId);
  };

  const getPaymentIcon = (method) => {
    switch (method) {
      case 'cash':
        return <Banknote className="w-4 h-4" />;
      case 'online':
      case 'card':
      case 'digital_wallet':
        return <CreditCard className="w-4 h-4" />;
      default:
        return <CreditCard className="w-4 h-4" />;
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-sm border border-white/20">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Recent Expenses</h3>
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-slate-100">
              <div className="flex items-center space-x-3">
                <Skeleton className="w-10 h-10 rounded-lg" />
                <div>
                  <Skeleton className="w-24 h-4 mb-2" />
                  <Skeleton className="w-16 h-3" />
                </div>
              </div>
              <Skeleton className="w-16 h-6" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-sm border border-white/20"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-slate-900">Recent Expenses</h3>
        <ArrowUpRight className="w-5 h-5 text-slate-400" />
      </div>

      <div className="space-y-4">
        {expenses.length > 0 ? (
          expenses.map((expense, index) => {
            const category = getCategoryById(expense.category_id);
            return (
              <motion.div
                key={expense.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:bg-slate-50/80 transition-colors duration-200"
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 ${category?.color || 'bg-slate-300'} rounded-lg flex items-center justify-center`}>
                    {getPaymentIcon(expense.payment_method)}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{expense.description}</p>
                    <p className="text-sm text-slate-500">
                      {category?.name || 'Uncategorized'} • {format(new Date(expense.date), 'MMM dd')}
                    </p>
                  </div>
                </div>
                <p className="font-semibold text-slate-900">${expense.amount.toFixed(2)}</p>
              </motion.div>
            );
          })
        ) : (
          <div className="text-center py-8 text-slate-500">
            <p>No expenses this month yet</p>
            <p className="text-sm">Start tracking your expenses!</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}