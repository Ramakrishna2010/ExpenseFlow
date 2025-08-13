# Supabase Setup Guide for ExpenseFlow

This guide will walk you through setting up Supabase as the backend for your ExpenseFlow application.

## Prerequisites

- A Supabase account (free tier available)
- Your Supabase project URL and API keys

## Step 1: Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or log in to your account
3. Click "New Project"
4. Choose your organization
5. Enter project details:
   - **Name**: `expenseflow` (or your preferred name)
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose the closest region to your users
6. Click "Create new project"
7. Wait for the project to be created (this may take a few minutes)

## Step 2: Get Your Project Credentials

1. In your Supabase dashboard, go to **Settings** → **API**
2. Copy the following values:
   - **Project URL**: `https://your-project-id.supabase.co`
   - **anon/public key**: The `anon` key (starts with `eyJ...`)

## Step 3: Set Up Environment Variables

1. In your ExpenseFlow project root, create a `.env` file:
```bash
touch .env
```

2. Add your Supabase credentials to the `.env` file:
```env
REACT_APP_SUPABASE_URL=https://your-project-id.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your-anon-key-here
```

3. **Important**: Never commit the `.env` file to version control!

## Step 4: Set Up the Database Schema

1. In your Supabase dashboard, go to **SQL Editor**
2. Create a new query
3. Copy and paste the entire contents of `database/schema.sql`
4. Click "Run" to execute the SQL

This will create:
- `categories` table with default categories
- `expenses` table with proper relationships
- Row Level Security (RLS) policies
- Indexes for performance
- Triggers for automatic timestamp updates

## Step 5: Configure Authentication

1. In your Supabase dashboard, go to **Authentication** → **Settings**
2. Under **Site URL**, add your application URL:
   - For development: `http://localhost:3000`
   - For production: `https://yourdomain.com`
3. Under **Redirect URLs**, add:
   - `http://localhost:3000/auth`
   - `https://yourdomain.com/auth`

## Step 6: Test the Setup

1. Start your development server:
```bash
npm start
```

2. Navigate to `http://localhost:3000`
3. You should see the login page
4. Create a new account or sign in
5. Test adding expenses and categories

## Step 7: Verify Database Tables

1. In your Supabase dashboard, go to **Table Editor**
2. You should see:
   - `categories` table with 8 default categories
   - `expenses` table (empty initially)
   - `expense_summary` view

## Troubleshooting

### Common Issues

1. **"Missing Supabase environment variables" error**
   - Check that your `.env` file exists and has the correct values
   - Restart your development server after creating the `.env` file

2. **"Invalid API key" error**
   - Verify you're using the `anon` key, not the `service_role` key
   - Check that the project URL is correct

3. **"Table doesn't exist" error**
   - Make sure you ran the `database/schema.sql` script
   - Check the SQL Editor for any error messages

4. **Authentication not working**
   - Verify your Site URL and Redirect URLs are correct
   - Check the browser console for CORS errors

### Database Connection Issues

1. **Check RLS policies**: Make sure Row Level Security is properly configured
2. **Verify permissions**: Ensure the `anon` and `authenticated` roles have proper access
3. **Check indexes**: Verify that the performance indexes were created

## Security Considerations

1. **Row Level Security (RLS)**: Enabled by default to ensure users can only access their own data
2. **API Keys**: The `anon` key is safe to use in client-side code
3. **Environment Variables**: Never expose your `.env` file or API keys
4. **User Authentication**: All expense operations require user authentication

## Performance Optimization

1. **Indexes**: The schema includes indexes on frequently queried columns
2. **Views**: The `expense_summary` view provides optimized expense summaries
3. **Pagination**: The API supports limiting results for better performance

## Production Deployment

1. **Update environment variables** with your production Supabase project
2. **Configure custom domains** in Supabase if needed
3. **Set up monitoring** in Supabase dashboard
4. **Enable backups** for production data

## Support

If you encounter issues:
1. Check the [Supabase documentation](https://supabase.com/docs)
2. Review the [Supabase community forum](https://github.com/supabase/supabase/discussions)
3. Check the browser console for error messages
4. Verify all environment variables are set correctly

## Next Steps

After successful setup:
1. Customize the default categories if needed
2. Add additional database indexes based on your usage patterns
3. Set up automated backups
4. Configure monitoring and alerts
5. Consider setting up a staging environment for testing

---

**Note**: This setup provides a secure, scalable foundation for your expense tracking application. The Row Level Security ensures data privacy, while the optimized schema provides good performance for typical usage patterns.