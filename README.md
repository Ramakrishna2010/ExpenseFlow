# ExpenseFlow

A smart expense tracking application built with React, featuring a beautiful UI and comprehensive expense management capabilities.

## Features

- 📊 **Dashboard**: Overview of spending patterns and statistics
- 💰 **Add Expenses**: Quick and easy expense entry with categories
- 📈 **Analytics**: Detailed spending insights and charts
- 🏷️ **Categories**: Customizable expense categories with icons and colors
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile
- 🎨 **Modern UI**: Beautiful gradient design with smooth animations

## Tech Stack

- **Frontend**: React 18, React Router DOM
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Database**: Supabase (PostgreSQL)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Supabase account and project

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd expenseflow
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory:
```env
REACT_APP_SUPABASE_URL=your_supabase_url
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## Project Structure

```
expenseflow/
├── src/                # Source code directory
│   ├── Components/     # Reusable UI components
│   │   ├── ui/        # Base UI components (Button, Input, etc.)
│   │   ├── dashboard/ # Dashboard-specific components
│   │   ├── analytics/ # Analytics components
│   │   ├── categories/# Category management components
│   │   └── expenses/  # Expense-related components
│   ├── Pages/         # Main page components
│   ├── contexts/      # React contexts (Auth, etc.)
│   ├── api/           # API client configurations
│   ├── database/      # Database schemas and migrations
│   ├── utils.js       # Utility functions
│   ├── Layout.js      # Main layout component
│   ├── App.jsx        # Main application component
│   └── index.js       # Application entry point
├── public/            # Static assets
└── package.json       # Project dependencies and scripts
```

## Usage

### Adding Expenses
1. Navigate to "Add Expense" from the sidebar
2. Fill in the expense details (amount, description, category, date)
3. Use quick actions for common expenses
4. Save the expense

### Managing Categories
1. Go to "Categories" page
2. Create custom categories with icons and colors
3. Edit or deactivate existing categories
4. Use default categories for quick setup

### Viewing Analytics
1. Visit the "Analytics" page
2. Select different months to compare spending
3. View category breakdowns and payment method analysis
4. Get insights about your spending patterns

## Environment Variables

The following environment variables need to be set:

- `REACT_APP_SUPABASE_URL`: Your Supabase project URL
- `REACT_APP_SUPABASE_ANON_KEY`: Your Supabase anonymous/public key

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.