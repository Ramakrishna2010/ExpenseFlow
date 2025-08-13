
import React from 'react';
import { motion } from 'framer-motion';
import {
  Edit3, Trash2, Tag, Utensils, Car, ShoppingBag, Film, Zap, Heart, Plane, Book,
  Coffee, Home, Smartphone, Music, Gamepad2, Dumbbell, Shirt,
  Fuel, Stethoscope, GraduationCap, Briefcase, Gift
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

const icons = {
  utensils: Utensils, car: Car, 'shopping-bag': ShoppingBag, film: Film, zap: Zap, heart: Heart, plane: Plane, book: Book,
  coffee: Coffee, home: Home, smartphone: Smartphone, music: Music, 'gamepad-2': Gamepad2, dumbbell: Dumbbell, shirt: Shirt,
  fuel: Fuel, stethoscope: Stethoscope, 'graduation-cap': GraduationCap, briefcase: Briefcase, gift: Gift,
  tag: Tag,
  // Add any other icons you might use here
};

export default function CategoryGrid({ categories, onEditCategory, onDeleteCategory, isLoading }) {
  const getIcon = (iconName) => {
    return icons[iconName] || icons.tag;
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-sm border border-white/20">
            <Skeleton className="w-12 h-12 rounded-xl mb-4" />
            <Skeleton className="h-4 w-24 mb-2" />
            <Skeleton className="h-3 w-16" />
          </div>
        ))}
      </div>
    );
  }

  const activeCategories = categories.filter(cat => cat.is_active !== false);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {activeCategories.map((category, index) => {
        const IconComponent = getIcon(category.icon);
        return (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-sm border border-white/20 hover:shadow-lg transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 ${category.color || 'bg-slate-300'} rounded-xl flex items-center justify-center`}>
                <IconComponent className="w-6 h-6 text-white" />
              </div>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onEditCategory(category)}
                  className="h-8 w-8 text-slate-400 hover:text-blue-600"
                >
                  <Edit3 className="w-4 h-4" />
                </Button>
                {!category.is_default && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDeleteCategory(category.id)}
                    className="h-8 w-8 text-slate-400 hover:text-red-500"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
            <h3 className="font-semibold text-slate-900 mb-1">{category.name}</h3>
            <p className="text-sm text-slate-500">
              {category.is_default ? 'Default category' : 'Custom category'}
            </p>
          </motion.div>
        );
      })}

      {activeCategories.length === 0 && (
        <div className="col-span-full text-center py-16 text-slate-500">
          <p>No categories found.</p>
          <p className="text-sm mt-1">Create your first category to get started!</p>
        </div>
      )}
    </div>
  );
}
