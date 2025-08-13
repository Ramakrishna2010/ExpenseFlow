import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Banknote, CreditCard, Landmark, Wallet } from 'lucide-react';

const PAYMENT_METHODS = {
  cash: { color: '#10b981', icon: Banknote },
  card: { color: '#3b82f6', icon: CreditCard },
  online: { color: '#8b5cf6', icon: Landmark },
  digital_wallet: { color: '#f59e0b', icon: Wallet },
  bank_transfer: { color: '#ef4444', icon: Landmark },
};

export default function PaymentMethodChart({ expenses, isLoading }) {
  const getPaymentData = () => {
    const paymentTotals = {};
    expenses.forEach(expense => {
      paymentTotals[expense.payment_method] = (paymentTotals[expense.payment_method] || 0) + expense.amount;
    });
    return Object.entries(paymentTotals).map(([name, value]) => ({ name, value }));
  };

  const data = getPaymentData();

  if (isLoading) {
    return (
      <Card className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-sm border border-white/20">
        <CardHeader>
          <CardTitle>Payment Methods</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center gap-4">
          <Skeleton className="w-48 h-48 rounded-full" />
          <div className="flex-1 space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-sm border border-white/20">
      <CardHeader>
        <CardTitle>Payment Methods</CardTitle>
      </CardHeader>
      <CardContent>
        {data.length > 0 ? (
          <div className="flex flex-col md:flex-row items-center">
            <div className="w-full md:w-1/2 h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                    cornerRadius={5}
                  >
                    {data.map((entry) => (
                      <Cell key={`cell-${entry.name}`} fill={PAYMENT_METHODS[entry.name]?.color || '#94a3b8'} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(4px)',
                      border: '1px solid rgba(226, 232, 240, 1)',
                      borderRadius: '0.75rem',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full md:w-1/2 mt-4 md:mt-0 md:pl-4 space-y-2">
              {data.map((entry) => {
                const MethodIcon = PAYMENT_METHODS[entry.name]?.icon || Wallet;
                return (
                  <div key={entry.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <MethodIcon className="w-4 h-4" style={{ color: PAYMENT_METHODS[entry.name]?.color }} />
                      <span className="text-slate-700 capitalize">{entry.name.replace('_', ' ')}</span>
                    </div>
                    <span className="font-medium text-slate-800">${entry.value.toFixed(2)}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="text-center py-16 text-slate-500">
            <p>No payment data for this month.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}