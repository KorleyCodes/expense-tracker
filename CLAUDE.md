# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project context

This is a starter project for a Claude Code course: a React finance/expense tracker that **intentionally** ships with a bug, a poor UI and messy code, so they can be fixed step by step. Treat existing quirks as things to fix, not conventions to keep.

## Commands

```bash
npm install       # install dependencies
npm run dev       # Vite dev server at http://localhost:5173
npm run build     # production build to dist/
npm run preview   # serve the production build
npm run lint      # ESLint (flat config in eslint.config.js)
```

There is no test framework or test script yet.

## Architecture

- Plain JavaScript (JSX), React 19 and Vite 7. There's no TypeScript, router, state library or backend.
- `src/main.jsx` mounts `<App />` inside `StrictMode`. `src/index.css` holds global styles and `src/App.css` holds the app styles.
- `src/App.jsx` owns the only shared state: the `transactions` array in `useState`, seeded with hard-coded sample data. Nothing is saved, so the list resets when the page reloads. It also defines the `categories` array at module level and passes it to the form and the list.
- Child components (all in `src/`, props flow down and new data flows up through a callback):
  - `Summary` takes `transactions` and calculates the income, expense and balance totals.
  - `TransactionForm` keeps its own field state, builds the new transaction and passes it to `App` through `onAdd`.
  - `TransactionList` keeps its own filter state (type and category) and filters `transactions` on every render. Each row has a Delete button that asks for confirmation with `window.confirm`, then calls `onDelete(id)`; `App` removes the transaction.
- Each component has its own file in `src/` with a default export. State that only one component uses stays in that component; only state shared between components is lifted into `App`.
- Transaction shape: `{ id, description, amount: number, type: "income" | "expense", category, date: "YYYY-MM-DD" }`. New transactions get their `id` from `Date.now()`.

## Known issues (intentional, from the course setup)

- The seed entry "Freelance Work" has `type: "expense"` but `category: "salary"`.

## Lint notes

- `no-unused-vars` ignores names that start with an uppercase letter or an underscore (`^[A-Z_]`).
- `eslint-plugin-react-refresh` (Vite preset) warns when a component file also exports things that aren't components.
