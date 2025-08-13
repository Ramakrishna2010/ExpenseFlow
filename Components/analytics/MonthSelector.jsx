import React from 'react';
import { motion } from 'framer-motion';
import { format, addMonths, subMonths } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function MonthSelector({ selectedMonth, onMonthChange }) {
  const handlePrevMonth = () => {
    onMonthChange(subMonths(selectedMonth, 1));
  };

  const handleNextMonth = () => {
    onMonthChange(addMonths(selectedMonth, 1));
  };

  return (
    <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-white/20 p-1.5 rounded-xl">
      <Button variant="ghost" size="icon" onClick={handlePrevMonth} className="h-8 w-8">
        <ChevronLeft className="w-5 h-5 text-slate-600" />
      </Button>
      <span className="font-semibold text-slate-800 text-center w-32">
        {format(selectedMonth, 'MMMM yyyy')}
      </span>
      <Button variant="ghost" size="icon" onClick={handleNextMonth} className="h-8 w-8">
        <ChevronRight className="w-5 h-5 text-slate-600" />
      </Button>
    </div>
  );
}