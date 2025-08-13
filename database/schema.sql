-- ExpenseFlow Database Schema for Supabase
-- Run this in your Supabase SQL editor

-- Enable Row Level Security (RLS)
ALTER DATABASE postgres SET "app.jwt_secret" TO 'your-jwt-secret-here';

-- Create custom types for payment methods
CREATE TYPE payment_method_type AS ENUM (
  'cash',
  'online',
  'card',
  'bank_transfer',
  'digital_wallet'
);

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  icon VARCHAR(100) DEFAULT 'tag',
  color VARCHAR(50) DEFAULT 'bg-blue-500',
  is_default BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create expenses table
CREATE TABLE IF NOT EXISTS expenses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  amount DECIMAL(10,2) NOT NULL CHECK (amount > 0),
  description TEXT NOT NULL,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  payment_method payment_method_type DEFAULT 'cash',
  date DATE NOT NULL,
  notes TEXT,
  location VARCHAR(255),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_expenses_user_id ON expenses(user_id);
CREATE INDEX IF NOT EXISTS idx_expenses_date ON expenses(date);
CREATE INDEX IF NOT EXISTS idx_expenses_category_id ON expenses(category_id);
CREATE INDEX IF NOT EXISTS idx_expenses_payment_method ON expenses(payment_method);
CREATE INDEX IF NOT EXISTS idx_categories_is_active ON categories(is_active);

-- Enable Row Level Security
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE expenses ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for categories (public read, authenticated users can create/update)
CREATE POLICY "Categories are viewable by everyone" ON categories
  FOR SELECT USING (true);

CREATE POLICY "Users can create categories" ON categories
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Users can update their own categories" ON categories
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Users can delete their own categories" ON categories
  FOR DELETE USING (auth.role() = 'authenticated');

-- Create RLS policies for expenses
CREATE POLICY "Users can view their own expenses" ON expenses
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own expenses" ON expenses
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own expenses" ON expenses
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own expenses" ON expenses
  FOR DELETE USING (auth.uid() = user_id);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers to automatically update updated_at
CREATE TRIGGER update_categories_updated_at
  BEFORE UPDATE ON categories
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_expenses_updated_at
  BEFORE UPDATE ON expenses
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Insert default categories
INSERT INTO categories (name, icon, color, is_default) VALUES
  ('Food & Dining', 'utensils', 'bg-orange-500', true),
  ('Transportation', 'car', 'bg-blue-500', true),
  ('Shopping', 'shopping-bag', 'bg-pink-500', true),
  ('Entertainment', 'film', 'bg-purple-500', true),
  ('Bills & Utilities', 'zap', 'bg-yellow-500', true),
  ('Healthcare', 'heart', 'bg-red-500', true),
  ('Travel', 'plane', 'bg-indigo-500', true),
  ('Education', 'book', 'bg-green-500', true)
ON CONFLICT (name) DO NOTHING;

-- Create a view for expense summaries
CREATE OR REPLACE VIEW expense_summary AS
SELECT 
  e.user_id,
  e.category_id,
  c.name as category_name,
  c.color as category_color,
  COUNT(*) as transaction_count,
  SUM(e.amount) as total_amount,
  AVG(e.amount) as average_amount,
  MIN(e.date) as first_expense_date,
  MAX(e.date) as last_expense_date
FROM expenses e
LEFT JOIN categories c ON e.category_id = c.id
WHERE c.is_active = true
GROUP BY e.user_id, e.category_id, c.name, c.color;

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL FUNCTIONS IN SCHEMA public TO anon, authenticated;