
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  X, Save, Tag, Utensils, Car, ShoppingBag, Film, Zap, Heart, Plane, Book,
  Coffee, Home, Smartphone, Music, Gamepad2, Dumbbell, Shirt,
  Fuel, Stethoscope, GraduationCap, Briefcase, Gift
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const AVAILABLE_ICONS = [
  'utensils', 'car', 'shopping-bag', 'film', 'zap', 'heart', 'plane', 'book',
  'coffee', 'home', 'smartphone', 'music', 'gamepad-2', 'dumbbell', 'shirt',
  'fuel', 'stethoscope', 'graduation-cap', 'briefcase', 'gift'
];

const AVAILABLE_COLORS = [
  'bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500', 'bg-blue-500',
  'bg-indigo-500', 'bg-purple-500', 'bg-pink-500', 'bg-teal-500', 'bg-cyan-500'
];

const icons = {
  utensils: Utensils, car: Car, 'shopping-bag': ShoppingBag, film: Film, zap: Zap, heart: Heart, plane: Plane, book: Book,
  coffee: Coffee, home: Home, smartphone: Smartphone, music: Music, 'gamepad-2': Gamepad2, dumbbell: Dumbbell, shirt: Shirt,
  fuel: Fuel, stethoscope: Stethoscope, 'graduation-cap': GraduationCap, briefcase: Briefcase, gift: Gift,
  tag: Tag
};

export default function CategoryForm({ category, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    name: category?.name || '',
    icon: category?.icon || 'tag',
    color: category?.color || 'bg-blue-500'
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    setIsLoading(true);
    try {
      await onSave(formData);
    } finally {
      setIsLoading(false);
    }
  };

  const getIcon = (iconName) => {
    return icons[iconName] || icons.tag;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onCancel}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <h2 className="text-xl font-semibold text-slate-900">
            {category ? 'Edit Category' : 'Create Category'}
          </h2>
          <Button variant="ghost" size="icon" onClick={onCancel}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Category Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Category Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter category name"
              required
            />
          </div>

          {/* Icon Selection */}
          <div className="space-y-3">
            <Label>Choose Icon</Label>
            <div className="grid grid-cols-5 gap-3">
              {AVAILABLE_ICONS.map((iconName) => {
                const IconComponent = getIcon(iconName);
                return (
                  <button
                    key={iconName}
                    type="button"
                    onClick={() => setFormData({ ...formData, icon: iconName })}
                    className={`p-3 rounded-xl border-2 transition-all duration-200 ${
                      formData.icon === iconName
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <IconComponent className="w-5 h-5 text-slate-600" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color Selection */}
          <div className="space-y-3">
            <Label>Choose Color</Label>
            <div className="grid grid-cols-5 gap-3">
              {AVAILABLE_COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setFormData({ ...formData, color })}
                  className={`w-10 h-10 ${color} rounded-xl border-4 transition-all duration-200 ${
                    formData.color === color
                      ? 'border-slate-800 scale-110'
                      : 'border-white hover:scale-105'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Preview */}
          <div className="space-y-3">
            <Label>Preview</Label>
            <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
              <div className={`w-12 h-12 ${formData.color} rounded-xl flex items-center justify-center`}>
                {React.createElement(getIcon(formData.icon), { className: "w-6 h-6 text-white" })}
              </div>
              <div>
                <p className="font-medium text-slate-900">{formData.name || 'Category Name'}</p>
                <p className="text-sm text-slate-500">Custom category</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              className="flex-1"
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700"
              disabled={isLoading || !formData.name.trim()}
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
              ) : (
                <Save className="w-4 h-4 mr-2" />
              )}
              {category ? 'Update' : 'Create'} Category
            </Button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
