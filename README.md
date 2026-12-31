# SpendWise

SpendWise is a personal budgeting application for planning monthly budgets, allocating money to spending categories and savings, and tracking spending by category.

## Features

- Register, log in, and manage a personal account.
- Create monthly budgets and copy a previous month's budget.
- Create categories and allocate budget to them.
- Plan monthly savings.
- Record and review spending by category.
- Navigate between months and choose a preferred currency.

## Technology

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, TanStack Query
- **Backend:** Node.js, Express
- **Database:** PostgreSQL
- **Authentication:** JSON Web Tokens

## Requirements

- Node.js and npm
- PostgreSQL

## Setup

### 1. Create the database

Create a PostgreSQL database, then create its tables using the SQL in [DATABASE_DESIGN.md](./DATABASE_DESIGN.md). Run the table definitions in dependency order, then create the partial unique indexes in section 5.6. The repository does not currently include automated database migrations.

### 2. Configure the backend

Create `backend/.env`:

```env
NODE_ENV=development
PORT=5000
JWT_SECRET=replace-with-a-long-random-secret
DB_HOST=localhost
DB_PORT=5432
DB_NAME=spendwise
DB_USER=postgres
DB_PASSWORD=your-local-database-password
```

Use your local PostgreSQL credentials. Do not commit `.env` files or real secrets.

Install dependencies and start the API:

```bash
cd backend
npm install
node src/server.js
```

The API listens on port `5000` by default. Its health endpoint is `http://localhost:5000/api/health`.

### 3. Configure the frontend

Create `frontend/.env.local`:

```env
VITE_API_URL=http://localhost:5000/api
```

Install dependencies and start the development server:

```bash
cd frontend
npm install
npm run dev
```

Vite serves the frontend at `http://localhost:5173` by default. Keep the backend running while using the frontend.

## Frontend checks

Run these commands from the `frontend` directory:

```bash
npm run lint
npm run build
```

## Project structure

```text
backend/
  src/
    config/       Database configuration
    middleware/   Request middleware
    routes/       API routes
frontend/
  src/
    components/   Reusable UI components
    hooks/        Data and action hooks
    pages/        Application pages
    services/     API services
    types/        TypeScript types
DATABASE_DESIGN.md
PROJECT_REQUIREMENTS.md
```

## Project documents

- [Project requirements](./PROJECT_REQUIREMENTS.md)
- [Database design](./DATABASE_DESIGN.md)
