import express from 'express';
import 'dotenv/config';
import authRoutes from './routes/auth.routes.js';
import categoryRoutes from './routes/category.routes.js';

const app = express();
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

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
