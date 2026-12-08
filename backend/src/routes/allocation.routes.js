import express from 'express';
import authenticateToken from '../middleware/auth.middleware.js';
import pool from '../config/database.js';

const router = express.Router();

router.get('/:monthlyBudgetId', authenticateToken, async (req, res) => {
  try {
    const monthlyBudgetId = Number(req.params.monthlyBudgetId);

    if (!Number.isInteger(monthlyBudgetId) || monthlyBudgetId <= 0) {
      return res.status(400).json({
        message: 'Invalid monthly budget id',
      });
    }

    const budgetOwnershipCheck = await pool.query(
      'SELECT id FROM monthly_budgets WHERE id = $1 AND user_id = $2',
      [monthlyBudgetId, req.user.userId]
    );

    if (budgetOwnershipCheck.rows.length === 0) {
      return res.status(404).json({
        message: 'Monthly budget not found',
      });
    }

    const result = await pool.query(
      'SELECT * FROM budget_allocations WHERE monthly_budget_id = $1 ORDER BY id',
      [monthlyBudgetId]
    );

    const allocations = result.rows;

    return res.status(200).json({
      message: 'Budget allocations retrieved successfully',
      allocations,
    });
  } catch (error) {
    console.error('Failed to fetch allocation', error);
    return res.status(500).json({
      message: 'Internal server error',
    });
  }
});

export default router;
