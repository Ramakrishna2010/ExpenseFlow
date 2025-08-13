
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Cell } from 'recharts';
import { format, subMonths, startOfMonth, endOfMonth } from 'date-fns';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function MonthlyComparisonChart({ expenses, selectedMonth, isLoading }) {
  const generateMonthlyData = () => {
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const monthDate = subMonths(selectedMonth, i);
      const monthStart = startOfMonth(monthDate);
      const monthEnd = endOfMonth(monthDate);
      
      const monthExpenses = expenses.filter(expense => {
        const expenseDate = new Date(expense.date);
        return expenseDate >= monthStart && expenseDate <= monthEnd;
      });
      
      const total = monthExpenses.reduce((sum, expense) => sum + expense.amount, 0);
      
      months.push({
        name: format(monthDate, 'MMM'),
        spending: total,
      });
    }
    return months;
  };

  const data = generateMonthlyData();

  if (isLoading) {
    return (
      <Card className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-sm border border-white/20">
        <CardHeader>
          <CardTitle>Spending Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-64 w-full" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-sm border border-white/20">
      <CardHeader>
        <CardTitle>Spending Over Time</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false}/>
              <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{fill: '#64748b', fontSize: 12}}/>
              <YAxis tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} tick={{fill: '#64748b', fontSize: 12}}/>
              <Tooltip
                cursor={{ fill: 'rgba(241, 245, 249, 0.5)' }}
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(4px)',
                  border: '1px solid rgba(226, 232, 240, 1)',
                  borderRadius: '0.75rem',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
                }}
              />
              <Bar dataKey="spending" radius={[4, 4, 0, 0]}>
                  {
                    data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={format(subMonths(selectedMonth, 5 - index), 'MMM') === format(selectedMonth, 'MMM') ? '#2563eb' : '#93c5fd'}/>
                    ))
                  }
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
