# 🚀 Expense Tracker 2060

A futuristic web-based expense tracker application that allows you to add income and expenses, calculate your total balance, and visualize your financial data with interactive charts and diagrams. Designed for Indian users with INR currency support.

## ✨ Features

- ➕ Add income/expense transactions with categories and dates
- 💰 Real-time balance calculation (Income - Expenses) in INR
- 📊 Interactive financial charts and visualizations:
  - Doughnut chart for expense breakdown by category
  - Bar chart comparing total income vs expenses
  - Line chart showing balance trend over time
- 📜 Transaction history with sorting by date
- 🔮 Futuristic glassmorphism UI design
- 💾 Data persistence using browser localStorage
- 📱 Responsive design for all devices
- 🇮🇳 Indian Rupee (INR) currency support

## 🎨 Futuristic UI Elements

- Glassmorphism design with backdrop blur effects
- Neon color scheme with cyan, magenta, and yellow accents
- Smooth animations and hover effects
- Orbitron font for headings
- Gradient backgrounds and glowing text effects

## 📊 Charts & Diagrams

The app includes three main visualizations:

1. **Expense Breakdown Pie Chart**: Shows how your expenses are distributed across different categories
2. **Income vs Expenses Bar Chart**: Compares your total income against total expenses
3. **Balance Trend Line Chart**: Displays how your balance has changed over time

## 🛠️ How to Use

1. Open `index.html` in your web browser
2. Add transactions by filling out the form:
   - Description: Brief description of the transaction
   - Amount: The monetary amount in INR
   - Type: Select "💰 Income" or "💸 Expense"
   - Category: Choose from predefined categories (Food, Transport, etc.)
   - Date: Select the transaction date
3. Click "✨ Add Transaction" to save
4. View your total balance and stats at the top (in INR)
5. Explore the interactive charts in the Financial Insights section
6. See all transactions in the history section (sorted by newest first)
7. Delete transactions using the "🗑️" button

## 📁 Files

- `index.html`: Main application structure with futuristic UI
- `style.css`: Advanced CSS with glassmorphism, animations, and responsive design
- `script.js`: JavaScript logic for data handling, calculations, and Chart.js integration
- `README.md`: This file

## 🔧 Data Handling

- Transactions are stored in the browser's localStorage with enhanced data structure
- Each transaction includes: ID, description, amount (in INR), type, category, and date
- Balance calculations update in real-time
- Charts automatically refresh when data changes
- Data persists between browser sessions

## 🎯 Categories

**Expense Categories:**
- 🍕 Food
- 🚗 Transport
- 🎬 Entertainment
- 💡 Bills
- 🛍️ Shopping
- 🏥 Health
- 🔄 Other

**Income Categories:**
- 💼 Salary
- 💻 Freelance
- 🔄 Other

## 🚀 Future-Proof Features

- Modular chart system for easy expansion
- Extensible category system
- Date-based sorting and filtering
- Responsive design for future devices
- Clean data architecture for API integration

## 🐛 Troubleshooting

- If the app doesn't load, ensure all files are in the same directory
- Charts require internet connection for Chart.js library
- Data persists between sessions via localStorage
- Clear browser data to reset all transactions
- For best experience, use a modern web browser with CSS backdrop-filter support

## 🛡️ Security & Privacy

- All data is stored locally in your browser
- No data is sent to external servers
- Transactions are stored securely in localStorage
- No personal information is collected or transmitted