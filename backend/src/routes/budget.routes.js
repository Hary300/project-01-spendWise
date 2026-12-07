import express from 'express';
import pool from '../config/database.js';
import authenticateToken from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/', authenticateToken, async (req, res) => {
  try {
    const { month, total_budget } = req.body;

    const monthRegex = /^[1-9]\d{3}-(0[1-9]|1[0-2])$/;

    if (!monthRegex.test(month)) {
      return res.status(400).json({
        message: 'Invalid month format. Use YYYY-MM',
      });
    }

    if (
      typeof total_budget !== 'number' ||
      !Number.isFinite(total_budget) ||
      total_budget < 0
    ) {
      return res.status(400).json({
        message: 'Total budget must be a non-negative number',
      });
    }

    const monthDate = `${month}-01`;
    const result = await pool.query(
      'INSERT INTO monthly_budgets (month, total_budget, user_id) VALUES ($1, $2, $3) RETURNING id, month, total_budget',
      [monthDate, total_budget, req.user.userId]
    );

    const budget = result.rows[0];
    return res.status(201).json({
      message: 'Monthly budget created successfully',
      budget,
    });
  } catch (error) {
    console.error('Create budget error: ', error);
    if (error.code === '23505') {
      return res.status(409).json({
        message: 'Monthly budget already exists',
      });
    }
    return res.status(500).json({
      message: 'Internal server error',
    });
  }
});

router.get('/:month', authenticateToken, async (req, res) => {
  try {
    const month = req.params.month;
    const monthRegex = /^[1-9]\d{3}-(0[1-9]|1[0-2])$/;

    if (!monthRegex.test(month)) {
      return res.status(400).json({
        message: 'Invalid month format. Use YYYY-MM',
      });
    }

    const monthDate = `${month}-01`;

    const result = await pool.query(
      'SELECT id, user_id, month, total_budget FROM monthly_budgets WHERE month = $1 AND user_id = $2',
      [monthDate, req.user.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'Monthly budget not found',
      });
    }

    const monthlyBudget = result.rows[0];

    return res.status(200).json({
      message: 'Monthly budget retrieved successfully',
      monthlyBudget,
    });
  } catch (error) {
    console.error('Failed to fetch budget: ', error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
});

router.put('/:budgetId', authenticateToken, async (req, res) => {
  try {
    const budgetId = Number(req.params.budgetId);
    const { total_budget } = req.body;

    if (!Number.isInteger(budgetId) || budgetId <= 0) {
      return res.status(400).json({
        message: 'Invalid monthly budget id',
      });
    }

    if (
      typeof total_budget !== 'number' ||
      !Number.isFinite(total_budget) ||
      total_budget < 0
    ) {
      return res.status(400).json({
        message: 'Total budget must be a non-negative number',
      });
    }

    const budgetOwnershipCheck = await pool.query(
      'SELECT id FROM monthly_budgets WHERE id = $1 AND user_id = $2',
      [budgetId, req.user.userId]
    );

    if (budgetOwnershipCheck.rows.length === 0) {
      return res.status(404).json({
        message: 'Monthly budget not found',
      });
    }

    const result = await pool.query(
      'UPDATE monthly_budgets SET total_budget = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 AND user_id = $3 RETURNING id, month, total_budget, updated_at',
      [total_budget, budgetId, req.user.userId]
    );

    const updatedBudget = result.rows[0];
    return res.status(200).json({
      message: 'Monthly budget updated successfully',
      updatedBudget,
    });
  } catch (error) {
    console.error('Failed to update budget: ', error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
});

export default router;
