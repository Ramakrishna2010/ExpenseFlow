import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { format, startOfMonth, endOfMonth, subMonths } from 'date-fns';
import { Lightbulb, TrendingUp, BarChartHorizontal, Pizza } from 'lucide-react';

export default function ExpenseInsights({ expenses, allExpenses, categories, selectedMonth }) {
  const previousMonthStart = startOfMonth(subMonths(selectedMonth, 1));
  const previousMonthEnd = endOfMonth(subMonths(selectedMonth, 1));

  const previousMonthExpenses = allExpenses.filter(e => {
    const expenseDate = new Date(e.date);
    return expenseDate >= previousMonthStart && expenseDate <= previousMonthEnd;
  });

  const currentMonthTotal = expenses.reduce((sum, e) => sum + e.amount, 0);
  const previousMonthTotal = previousMonthExpenses.reduce((sum, e) => sum + e.amount, 0);

  const monthlyChange = previousMonthTotal > 0 ? ((currentMonthTotal - previousMonthTotal) / previousMonthTotal) * 100 : 0;

  const topCategory = () => {
    if (expenses.length === 0) return null;
    const categoryTotals = {};
    expenses.forEach(e => {
      categoryTotals[e.category_id] = (categoryTotals[e.category_id] || 0) + e.amount;
    });
    const topCatId = Object.keys(categoryTotals).reduce((a, b) => categoryTotals[a] > categoryTotals[b] ? a : b);
    const category = categories.find(c => c.id === topCatId);
    return category?.name;
  };
  
  const highestSpendingDay = () => {
    if (expenses.length === 0) return null;
    const dayTotals = {};
    expenses.forEach(e => {
        const day = format(new Date(e.date), 'do');
        dayTotals[day] = (dayTotals[day] || 0) + e.amount;
    });
    return Object.keys(dayTotals).reduce((a,b) => dayTotals[a] > dayTotals[b] ? a : b);
  };
  
  const topCatName = topCategory();
  const topDay = highestSpendingDay();

  const insights = [
    {
      icon: TrendingUp,
      text: `You spent ${Math.abs(monthlyChange).toFixed(0)}% ${monthlyChange >= 0 ? 'more' : 'less'} than last month.`,
      color: monthlyChange >= 0 ? 'text-red-500' : 'text-emerald-500',
      show: previousMonthTotal > 0
    },
    {
      icon: Pizza,
      text: `Your top spending category was "${topCatName}".`,
      color: 'text-blue-500',
      show: !!topCatName
    },
    {
      icon: BarChartHorizontal,
      text: `Your highest spending day was the ${topDay}.`,
      color: 'text-purple-500',
      show: !!topDay
    },
  ];

  return (
    <Card className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-sm border border-white/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-yellow-500" />
          Spending Insights
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {insights.filter(i => i.show).map((insight, index) => (
            <li key={index} className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-1">
                <insight.icon className={`w-4 h-4 ${insight.color}`} />
              </div>
              <p className="text-slate-700">{insight.text}</p>
            </li>
          ))}
          {insights.filter(i => i.show).length === 0 && (
              <p className="text-slate-500 text-center py-4">Not enough data for insights yet. Keep tracking!</p>
          )}
        </ul>
      </CardContent>
    </Card>
  );
}