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

router.post('/:budgetId/copy', authenticateToken, async (req, res) => {
  try {
    const budgetId = Number(req.params.budgetId);
    const { month } = req.body;

    if (!Number.isInteger(budgetId) || budgetId <= 0) {
      return res.status(400).json({
        message: 'Invalid monthly budget id',
      });
    }

    const monthRegex = /^[1-9]\d{3}-(0[1-9]|1[0-2])$/;
    if (!monthRegex.test(month)) {
      return res.status(400).json({
        message: 'Invalid month format. Use YYYY-MM',
      });
    }

    const sourceBudget = await pool.query(
      'SELECT id, user_id, month, total_budget FROM monthly_budgets WHERE id = $1 AND user_id = $2',
      [budgetId, req.user.userId]
    );

    if (sourceBudget.rows.length === 0) {
      return res.status(404).json({
        message: 'Source budget not found',
      });
    }

    const source = sourceBudget.rows[0];

    if (source.month.slice(0, 7) === month) {
      return res.status(400).json({
        message: 'Cannot copy budget to the same month',
      });
    }

    const targetBudget = await pool.query(
      'SELECT id FROM monthly_budgets WHERE month = $1 AND user_id = $2',
      [`${month}-01`, req.user.userId]
    );

    if (targetBudget.rows.length > 0) {
      return res.status(409).json({
        message: 'Monthly budget already exists',
      });
    }

    const client = await pool.connect();

    const newBudget = await pool.query(
      'INSERT INTO monthly_budgets (user_id, month, total_budget) VALUES ($1, $2, $3) RETURNING id, user_id, month, total_budget',
      [req.user.userId, `${month}-01`, source.total_budget]
    );

    const copiedBudget = newBudget.rows[0];

    const sourceCategories = await pool.query(
      'SELECT id, name FROM categories WHERE monthly_budget_id = $1',
      [source.id]
    );

    const categoryMap = new Map();

    for (const category of sourceCategories.rows) {
      const newCategory = await pool.query(
        'INSERT INTO categories (monthly_budget_id, name) VALUES ($1, $2) RETURNING id',
        [copiedBudget.id, category.name]
      );

      categoryMap.set(category.id, newCategory.rows[0].id);
    }

    const sourceAllocations = await pool.query(
      'SELECT category_id, allocation_type, amount FROM budget_allocations WHERE monthly_budget_id = $1',
      [source.id]
    );

    for (const allocation of sourceAllocations.rows) {
      const newCategoryId = allocation.category_id
        ? categoryMap.get(allocation.category_id)
        : null;

      const newAllocation = await pool.query(
        'INSERT INTO budget_allocations (monthly_budget_id, category_id, allocation_type, amount, total_spent) VALUES ($1, $2, $3, $4, $5) RETURNING monthly_budget_id, category_id, allocation_type, amount, total_spent',
        [
          copiedBudget.id,
          newCategoryId,
          allocation.allocation_type,
          allocation.amount,
          0,
        ]
      );
    }
  } catch (error) {
    console.error('Failed to copy budget: ', error);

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
