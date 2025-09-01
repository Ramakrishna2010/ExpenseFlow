import React, { useState, useEffect } from "react";
import { base44 } from "../api/base44Client";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Edit3, Trash2 } from "lucide-react";

import CategoryGrid from "../Components/categories/CategoryGrid";
import CategoryForm from "../Components/categories/CategoryForm";
import DefaultCategories from "../Components/categories/DefaultCategories";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await base44.entities.Category.list();
      setCategories(data);
    } catch (error) {
      console.error("Error loading categories:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveCategory = async (categoryData) => {
    try {
      if (editingCategory) {
        await base44.entities.Category.update(editingCategory.id, categoryData);
      } else {
        await base44.entities.Category.create(categoryData);
      }
      setShowForm(false);
      setEditingCategory(null);
      loadCategories();
    } catch (error) {
      console.error("Error saving category:", error);
    }
  };

  const handleEditCategory = (category) => {
    setEditingCategory(category);
    setShowForm(true);
  };

  const handleDeleteCategory = async (categoryId) => {
    try {
      await base44.entities.Category.update(categoryId, { is_active: false });
      loadCategories();
    } catch (error) {
      console.error("Error deleting category:", error);
    }
  };

  const handleAddDefaultCategories = async () => {
    try {
      const defaultCats = [
        { name: "Food & Dining", icon: "utensils", color: "bg-orange-500", is_default: true },
        { name: "Transportation", icon: "car", color: "bg-blue-500", is_default: true },
        { name: "Shopping", icon: "shopping-bag", color: "bg-pink-500", is_default: true },
        { name: "Entertainment", icon: "film", color: "bg-purple-500", is_default: true },
        { name: "Bills & Utilities", icon: "zap", color: "bg-yellow-500", is_default: true },
        { name: "Healthcare", icon: "heart", color: "bg-red-500", is_default: true },
        { name: "Travel", icon: "plane", color: "bg-indigo-500", is_default: true },
        { name: "Education", icon: "book", color: "bg-green-500", is_default: true }
      ];
      
      await base44.entities.Category.bulkCreate(defaultCats);
      loadCategories();
    } catch (error) {
      console.error("Error adding default categories:", error);
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-8 pb-24 md:pb-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Categories</h1>
          <p className="text-slate-600 mt-1">Organize your expenses with custom categories</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-emerald-600 text-white px-6 py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-200"
        >
          <Plus className="w-5 h-5" />
          Add Category
        </motion.button>
      </div>

      {/* Default Categories Setup */}
      {categories.length === 0 && !isLoading && (
        <DefaultCategories onAddDefaults={handleAddDefaultCategories} />
      )}

      {/* Categories Grid */}
      <CategoryGrid
        categories={categories}
        onEditCategory={handleEditCategory}
        onDeleteCategory={handleDeleteCategory}
        isLoading={isLoading}
      />

      {/* Category Form Modal */}
      <AnimatePresence>
        {showForm && (
          <CategoryForm
            category={editingCategory}
            onSave={handleSaveCategory}
            onCancel={() => {
              setShowForm(false);
              setEditingCategory(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}