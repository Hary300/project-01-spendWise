import express from 'express';
import 'dotenv/config';
import authRoutes from './routes/auth.routes.js';
import categoryRoutes from './routes/category.routes.js';
import budgetRoutes from './routes/budget.routes.js';
import allocationRoutes from './routes/allocation.routes.js';
import spendingRoutes from './routes/spending.routes.js';
import cors from 'cors';

if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET is required');
}

const app = express();
app.use(
  cors({
    origin: 'http://localhost:5173',
  })
);
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get('/api', (req, res) => {
  res.json({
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

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
