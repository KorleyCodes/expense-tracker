# Expense Tracker

A simple finance tracker built with React. Record your income and expenses, see your totals at a glance, filter your transactions, and remove ones you no longer need.

## Features

- **Summary cards**: total income, total expenses and the balance, updated as you add or delete transactions
- **Spending by category**: a bar chart of your expenses, biggest category first, with the amount for each
- **Add transactions** with a description, amount, type (income or expense) and category
- **Filter** the list by type and by category
- **Delete transactions**, with a confirmation prompt so nothing is removed by accident

## Built with

- [React 19](https://react.dev/)
- [Vite 7](https://vite.dev/) for the dev server and build
- [Recharts 3](https://recharts.github.io/) for the bar chart
- ESLint for linting

## Getting started

You'll need [Node.js](https://nodejs.org/) installed.

```bash
git clone https://github.com/KorleyCodes/expense-tracker.git
cd expense-tracker
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

### Other commands

| Command | What it does |
|---|---|
| `npm run build` | Builds the app for production into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Checks the code with ESLint |

## Project structure

```
src/
├── App.jsx              # Holds the list of transactions and puts the page together
├── Summary.jsx          # Income, expense and balance cards
├── SpendingChart.jsx    # Bar chart of expenses by category
├── TransactionForm.jsx  # Form for adding a transaction
├── TransactionList.jsx  # Filters and the transactions table, with delete buttons
├── App.css              # App styles
└── main.jsx             # Entry point
```

## Progress so far

This project started from the starter code of [Mosh Hamedani's Claude Code course](https://codewithmosh.com/p/claude-code), which came with a bug, a basic UI and messy code on purpose. So far I've:

- **Fixed the totals bug**: amounts were stored as text, so the totals were joined together instead of added up
- **Refactored** the single large `App` component into smaller `Summary`, `TransactionForm` and `TransactionList` components
- **Added deleting** transactions with a confirmation prompt
- **Added a bar chart** showing spending by category

## Limitations

- Transactions are kept in memory only, so refreshing the page resets the list to the sample data.
