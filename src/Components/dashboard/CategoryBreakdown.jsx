import React from "react";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = [
  '#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', 
  '#ef4444', '#06b6d4', '#84cc16', '#f97316'
];

export default function CategoryBreakdown({ expenses, categories }) {
  const getCategoryData = () => {
    const categoryTotals = {};
    
    expenses.forEach(expense => {
      const category = categories.find(cat => cat.id === expense.category_id);
      const categoryName = category?.name || 'Uncategorized';
      
      categoryTotals[categoryName] = (categoryTotals[categoryName] || 0) + expense.amount;
    });
    
    return Object.entries(categoryTotals)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  };

  const data = getCategoryData();

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg shadow-lg border border-white/20">
          <p className="font-medium text-slate-900">{data.payload.name}</p>
          <p className="text-sm text-slate-600">${data.value.toFixed(2)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-sm border border-white/20"
    >
      <h3 className="text-lg font-semibold text-slate-900 mb-6">Category Breakdown</h3>
      
      {data.length > 0 ? (
        <div className="flex flex-col lg:flex-row items-center">
          <div className="w-full lg:w-1/2 h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="w-full lg:w-1/2 space-y-3 mt-4 lg:mt-0">
            {data.map((entry, index) => (
              <div key={entry.name} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="text-sm font-medium text-slate-700">{entry.name}</span>
                </div>
                <span className="text-sm font-semibold text-slate-900">
                  ${entry.value.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-8 text-slate-500">
          <p>No category data available</p>
        </div>
      )}
    </motion.div>
  );
}