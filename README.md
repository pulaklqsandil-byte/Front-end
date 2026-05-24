# Personal Finance Autopilot

Production-ready MERN dashboard for income, expenses, budgets, savings goals, analytics, insights, reports, and JWT authentication.

## Folder Structure

```text
personal-finance-autopilot/
  client/                 React + Tailwind dashboard
    src/components/       Reusable UI
    src/features/         Transactions, budgets, goals
    src/hooks/            Async and debounce hooks
    src/lib/              API client, categories, formatting
    src/state/            Auth context
  server/                 Node.js + Express + MongoDB API
    src/controllers/      Route handlers
    src/middleware/       Auth, validation, errors
    src/models/           User, Transaction, Budget, Goal schemas
    src/routes/           REST route definitions
    src/services/         Analytics, reports, tokens, dates
    src/validation/       Zod validation layer
```

## Setup

1. Copy environment files:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

2. Update `server/.env` with a strong `JWT_SECRET` and your MongoDB URI. `CLIENT_URL` can contain a comma-separated list of frontend origins.

3. Install dependencies and run the app:

```bash
npm run install:all
npm run dev
```

Client runs on `http://localhost:5173`; API runs on `http://localhost:5000`. In local development, the client calls `/api` and Vite proxies those requests to the API server.

## API Endpoints

All protected routes require `Authorization: Bearer <token>`.

### Authentication

- `POST /api/auth/register` `{ name, email, password }`
- `POST /api/auth/login` `{ email, password }`
- `GET /api/auth/me`
- `POST /api/auth/logout`

### Dashboard and Analytics

- `GET /api/dashboard`

Returns total income, total expenses, total savings, monthly balance, current month income and expenses, savings rate, financial health score, charts, budget progress, goal progress, and generated insights.

### Transactions

- `GET /api/transactions?page=1&limit=10&type=expense&category=Food&search=coffee&startDate=2026-05-01&endDate=2026-05-31`
- `POST /api/transactions` `{ type, amount, category, description, date }`
- `PATCH /api/transactions/:id`
- `DELETE /api/transactions/:id`

Duplicate prevention is enforced by a unique compound index per user, transaction type, amount, category, date, and description.

### Budgets

- `GET /api/budgets?month=5&year=2026`
- `POST /api/budgets` `{ category, amount, month, year }`
- `PATCH /api/budgets/:id`
- `DELETE /api/budgets/:id`

Budgets are category-wise and month-specific, with overspending alerts in `/api/dashboard`.

### Goals

- `GET /api/goals`
- `POST /api/goals` `{ title, targetAmount, currentAmount, targetDate }`
- `PATCH /api/goals/:id`
- `DELETE /api/goals/:id`

### Reports

- `GET /api/reports/export?type=monthly&format=pdf`
- `GET /api/reports/export?type=category&format=excel`
- `GET /api/reports/export?type=savings&format=pdf`

## Security and Performance

- JWT authentication with bcrypt password hashing.
- Protected routes and ownership checks for every user resource.
- Centralized error handling with user-friendly messages.
- Zod validation and MongoDB query sanitization.
- Helmet security headers, rate limiting, HPP protection, CORS, compression.
- MongoDB indexes for user/date/type/category queries.
- API analytics cache with invalidation after writes.
- Frontend lazy loading, debounced search, pagination, optimistic deletion, skeleton loading, error boundary, and toast notifications.

## Categories

Income: Salary, Freelancing, Business, Investment, Other.

Expense: Food, Transportation, Shopping, Bills, Entertainment, Education, Health, Other.
