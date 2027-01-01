import express from 'express';
import 'dotenv/config';
import authRoutes from './routes/auth.routes.js';
import categoryRoutes from './routes/category.routes.js';
import budgetRoutes from './routes/budget.routes.js';
import allocationRoutes from './routes/allocation.routes.js';
import spendingRoutes from './routes/spending.routes.js';
import cors from 'cors';
import helmet from 'helmet';

if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET is required');
}

const allowedEnvironments = ['development', 'test', 'production'];

if (!allowedEnvironments.includes(process.env.NODE_ENV)) {
  throw new Error('Invalid NODE_ENV configuration');
}

const app = express();
app.use(helmet());
app.use(
  cors({
    origin: 'http://localhost:5173',
  })
);
app.use(express.json({ limit: '10kb' }));

const PORT = process.env.PORT || 5000;

app.get('/api', (req, res) => {
  res.status(200).json({
    message: 'SpendWise API is running',
  });
});

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'SpendWise API is healthy',
  });
});

app.use('/api/auth', authRoutes);

app.use('/api/categories', categoryRoutes);

app.use('/api/budgets', budgetRoutes);

app.use('/api/allocations', allocationRoutes);

app.use('/api/spending', spendingRoutes);

app.use((req, res) => {
  return res.status(404).json({
    message: 'Route not found',
  });
});

app.use((err, req, res, next) => {
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  if (err.type === 'entity.too.large') {
    return res.status(413).json({
      message: 'Request body is too large',
    });
  }

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      message: 'Invalid JSON format',
    });
  }

  const statusCode =
    Number.isInteger(err.status || err.statusCode) &&
    (err.status || err.statusCode) >= 400 &&
    (err.status || err.statusCode) <= 599
      ? err.status || err.statusCode
      : 500;
  const message =
    statusCode >= 500 && process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : err.message || 'Internal server error';

  return res.status(statusCode).json({
    message,
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
