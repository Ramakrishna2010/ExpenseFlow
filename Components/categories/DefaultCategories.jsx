import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function DefaultCategories({ onAddDefaults }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-2xl p-8 text-center border border-blue-100"
    >
      <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
        <Sparkles className="w-8 h-8 text-white" />
      </div>
      
      <h3 className="text-xl font-semibold text-slate-900 mb-2">
        Get Started with Default Categories
      </h3>
      
      <p className="text-slate-600 mb-6 max-w-md mx-auto">
        We'll add common expense categories like Food & Dining, Transportation, Shopping, and more to help you get started quickly.
      </p>
      
      <Button
        onClick={onAddDefaults}
        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium px-6 py-3 rounded-xl"
      >
        <Plus className="w-5 h-5 mr-2" />
        Add Default Categories
      </Button>
    </motion.div>
  );
}