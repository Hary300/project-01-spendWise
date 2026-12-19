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
    console.error('Failed to fetch allocations:', error);
    return res.status(500).json({
      message: 'Internal server error',
    });
  }
});

router.post('/:monthlyBudgetId', authenticateToken, async (req, res) => {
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

    const { categoryId, amount } = req.body;

    if (!Number.isInteger(categoryId) || categoryId <= 0) {
      return res.status(400).json({
        message: 'Invalid category id',
      });
    }

    if (typeof amount !== 'number' || !Number.isFinite(amount) || amount < 0) {
      return res.status(400).json({
        message: 'Amount must be a non-negative number',
      });
    }

    const categoryOwnershipCheck = await pool.query(
      'SELECT id FROM categories WHERE id = $1 AND monthly_budget_id = $2',
      [categoryId, monthlyBudgetId]
    );

    if (categoryOwnershipCheck.rows.length === 0) {
      return res.status(404).json({
        message: 'Category not found',
      });
    }

    const totalBudgetResult = await pool.query(
      'SELECT total_budget FROM monthly_budgets WHERE id = $1',
      [monthlyBudgetId]
    );

    const totalBudget = Number(totalBudgetResult.rows[0].total_budget);
    const amountAllocationsResult = await pool.query(
      'SELECT amount FROM budget_allocations WHERE monthly_budget_id = $1',
      [monthlyBudgetId]
    );

    const amountAllocations = amountAllocationsResult.rows;
    const totalAmountAllocations =
      amountAllocations.reduce((acc, cur) => Number(cur.amount) + acc, 0) +
      amount;

    if (totalAmountAllocations > totalBudget) {
      return res.status(400).json({
        message: 'Total allocations cannot exceed monthly budget',
      });
    }

    const result = await pool.query(
      `INSERT INTO budget_allocations (monthly_budget_id, category_id, allocation_type, amount, total_spent) VALUES ($1, $2, 'category', $3, 0) RETURNING monthly_budget_id, category_id, allocation_type, amount, total_spent`,
      [monthlyBudgetId, categoryId, amount]
    );

    const newAllocation = result.rows[0];

    return res.status(201).json({
      message: 'Budget allocation created successfully',
      newAllocation,
    });
  } catch (error) {
    console.error('Failed to create allocation:', error);

    if (error.code === '23505') {
      return res.status(409).json({
        message: 'Budget allocation already exists',
      });
    }
    return res.status(500).json({
      message: 'Internal server error',
    });
  }
});

router.patch(
  '/:monthlyBudgetId/:allocationId',
  authenticateToken,
  async (req, res) => {
    try {
      const monthlyBudgetId = Number(req.params.monthlyBudgetId);
      const allocationId = Number(req.params.allocationId);

      if (
        !Number.isInteger(monthlyBudgetId) ||
        !Number.isInteger(allocationId) ||
        monthlyBudgetId <= 0 ||
        allocationId <= 0
      ) {
        return res.status(400).json({
          message: 'Invalid monthly budget id or allocation id',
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

      const { amount } = req.body;
      if (
        typeof amount !== 'number' ||
        !Number.isFinite(amount) ||
        amount < 0
      ) {
        return res.status(400).json({
          message: 'Amount must be a non-negative number',
        });
      }

      const allocationOwnershipCheck = await pool.query(
        'SELECT id, total_spent FROM budget_allocations WHERE id = $1 AND monthly_budget_id = $2',
        [allocationId, monthlyBudgetId]
      );

      if (allocationOwnershipCheck.rows.length === 0) {
        return res.status(404).json({
          message: 'Budget allocation not found',
        });
      }

      const totalSpent = Number(allocationOwnershipCheck.rows[0].total_spent);

      if (amount < totalSpent) {
        return res.status(400).json({
          message: 'New allocation cannot be less than total spent',
        });
      }

      const totalBudgetResult = await pool.query(
        'SELECT total_budget FROM monthly_budgets WHERE id = $1 AND user_id = $2',
        [monthlyBudgetId, req.user.userId]
      );

      const totalBudget = Number(totalBudgetResult.rows[0].total_budget);

      const totalAmountAllocationsResult = await pool.query(
        'SELECT amount FROM budget_allocations WHERE id != $1 AND monthly_budget_id = $2',
        [allocationId, monthlyBudgetId]
      );

      const totalAmountAllocations =
        totalAmountAllocationsResult.rows.reduce(
          (acc, curr) => Number(curr.amount) + acc,
          0
        ) + amount;

      if (totalAmountAllocations > totalBudget) {
        return res.status(400).json({
          message: 'Total allocations cannot exceed monthly budget',
        });
      }

      const result = await pool.query(
        'UPDATE budget_allocations SET amount = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 AND monthly_budget_id = $3 RETURNING id, monthly_budget_id, category_id, allocation_type, amount, (SELECT name FROM categories WHERE id = budget_allocations.category_id) AS category_name',
        [amount, allocationId, monthlyBudgetId]
      );

      const editedAllocation = result.rows[0];

      return res.status(200).json({
        message: 'Budget allocation edited successfully',
        editedAllocation,
      });
    } catch (error) {
      console.error('Failed to edit allocation:', error);

      return res.status(500).json({
        message: 'Internal server error',
      });
    }
  }
);

router.delete(
  '/:monthlyBudgetId/:allocationId',
  authenticateToken,
  async (req, res) => {
    try {
      const monthlyBudgetId = Number(req.params.monthlyBudgetId);
      const allocationId = Number(req.params.allocationId);

      if (
        !Number.isInteger(monthlyBudgetId) ||
        !Number.isInteger(allocationId) ||
        monthlyBudgetId <= 0 ||
        allocationId <= 0
      ) {
        return res.status(400).json({
          message: 'Invalid monthly budget id or allocation id',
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

      const allocationOwnershipCheck = await pool.query(
        `SELECT id FROM budget_allocations WHERE id = $1 AND monthly_budget_id = $2 AND allocation_type = 'category'`,
        [allocationId, monthlyBudgetId]
      );

      if (allocationOwnershipCheck.rows.length === 0) {
        return res.status(404).json({
          message: 'Budget allocation not found',
        });
      }

      const result = await pool.query(
        `DELETE FROM budget_allocations WHERE id = $1 AND monthly_budget_id = $2 AND allocation_type = 'category' RETURNING id, monthly_budget_id, category_id, allocation_type, amount`,
        [allocationId, monthlyBudgetId]
      );

      const deletedAllocation = result.rows[0];

      return res.status(200).json({
        message: 'Budget allocation deleted successfully',
        deletedAllocation,
      });
    } catch (error) {
      console.error('Failed to delete allocation:', error);

      return res.status(500).json({
        message: 'Internal server error',
      });
    }
  }
);

router.patch(
  '/:monthlyBudgetId/:allocationId/spending',
  authenticateToken,
  async (req, res) => {
    try {
      const monthlyBudgetId = Number(req.params.monthlyBudgetId);
      const allocationId = Number(req.params.allocationId);

      if (
        !Number.isInteger(monthlyBudgetId) ||
        !Number.isInteger(allocationId) ||
        monthlyBudgetId <= 0 ||
        allocationId <= 0
      ) {
        return res.status(400).json({
          message: 'Invalid monthly budget id or allocation id',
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

      const { totalSpent } = req.body;

      if (
        typeof totalSpent !== 'number' ||
        !Number.isFinite(totalSpent) ||
        totalSpent < 0
      ) {
        return res.status(400).json({
          message: 'Total spent must be a non-negative number',
        });
      }

      const allocationOwnershipCheck = await pool.query(
        `SELECT id, amount, total_spent FROM budget_allocations WHERE id = $1 AND monthly_budget_id = $2 AND allocation_type = 'category'`,
        [allocationId, monthlyBudgetId]
      );

      if (allocationOwnershipCheck.rows.length === 0) {
        return res.status(404).json({
          message: 'Budget allocation not found',
        });
      }

      if (totalSpent > Number(allocationOwnershipCheck.rows[0].amount)) {
        return res.status(400).json({
          message: 'Total spent cannot exceed allocation amount',
        });
      }

      const result = await pool.query(
        `UPDATE budget_allocations SET total_spent = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 AND monthly_budget_id = $3 AND allocation_type = 'category' RETURNING id, monthly_budget_id, allocation_type, amount, total_spent, (SELECT name FROM categories WHERE id = budget_allocations.category_id) AS category_name`,
        [totalSpent, allocationId, monthlyBudgetId]
      );

      const editedSpentAllocation = result.rows[0];

      return res.status(200).json({
        message: 'Spending edited successfully',
        editedSpentAllocation,
      });
    } catch (error) {
      console.error('Failed to edit spending:', error);

      return res.status(500).json({
        message: 'Internal server error',
      });
    }
  }
);

export default router;
