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
- **The whole app lives in one component, `src/App.jsx`.** That component holds:
  - the transactions list in `useState`, seeded with hard-coded sample data. Nothing is saved, so the list resets when the page reloads.
  - the form fields (description, amount, type, category) and the filters (type, category), each in its own `useState`.
  - totals (income, expenses, balance) and the filtered list, recalculated on every render.
  - a hard-coded `categories` array that feeds both the form dropdown and the filter dropdown.
- Transaction shape: `{ id, description, amount, type: "income" | "expense", category, date: "YYYY-MM-DD" }`. New transactions get their `id` from `Date.now()`.

## Known issues (intentional, from the course setup)

- `amount` is stored as a **string**, both in the seed data and from the form input. Because of that, the `reduce` totals in `App.jsx` join the numbers together as text instead of adding them, so Income, Expenses and Balance come out wrong.
- The seed entry "Freelance Work" has `type: "expense"` but `category: "salary"`.

## Lint notes

- `no-unused-vars` ignores names that start with an uppercase letter or an underscore (`^[A-Z_]`).
- `eslint-plugin-react-refresh` (Vite preset) warns when a component file also exports things that aren't components.
