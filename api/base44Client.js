// Compatibility layer to replace base44Client with Supabase services
// This maintains the same API interface while using Supabase underneath

import { expenseService, categoryService } from './supabaseClient';

// Mock the base44Client interface
export const base44 = {
  entities: {
    Expense: {
      // List expenses with sorting and limit
      list: async (sortBy = '-date', limit = 100) => {
        return await expenseService.list(sortBy, limit);
      },
      
      // Create a new expense
      create: async (expenseData) => {
        return await expenseService.create(expenseData);
      },
      
      // Update an existing expense
      update: async (id, updates) => {
        return await expenseService.update(id, updates);
      },
      
      // Delete an expense
      delete: async (id) => {
        return await expenseService.delete(id);
      },
      
      // Filter expenses by criteria
      filter: async (criteria) => {
        return await expenseService.filter(criteria);
      }
    },
    
    Category: {
      // List all categories
      list: async () => {
        return await categoryService.list();
      },
      
      // Create a new category
      create: async (categoryData) => {
        return await categoryService.create(categoryData);
      },
      
      // Update an existing category
      update: async (id, updates) => {
        return await categoryService.update(id, updates);
      },
      
      // Delete a category (soft delete)
      delete: async (id) => {
        return await categoryService.delete(id);
      },
      
      // Filter categories by criteria
      filter: async (criteria) => {
        return await categoryService.filter(criteria);
      },
      
      // Bulk create categories
      bulkCreate: async (categories) => {
        return await categoryService.bulkCreate(categories);
      }
    }
  }
};

// Export for backward compatibility
export default base44;