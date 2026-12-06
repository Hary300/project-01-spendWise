import express from 'express';
import pool from '../config/database.js';

const router = express.Router();

router.get('/:monthlyBudgetId', async (req, res) => {
  try {
    const monthlyBudgetId = Number(req.params.monthlyBudgetId);

    if (!Number.isInteger(monthlyBudgetId) || monthlyBudgetId <= 0) {
      return res.status(400).json({
        message: 'Invalid monthly budget ID',
      });
    }

    const result = await pool.query(
      'SELECT * FROM categories WHERE monthly_budget_id = $1',
      [monthlyBudgetId]
    );

    res.status(200).json({
      categories: result.rows,
    });
  } catch (error) {
    console.error('Failed to fetch categories: ', error);
    res.status(500).json({
      message: 'Internal server error',
    });
  }
});

export default router;
