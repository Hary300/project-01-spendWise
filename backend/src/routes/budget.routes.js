import express from 'express';
import pool from '../config/database.js';
import authenticateToken from '../middleware/auth.middleware.js';

const router = express.Router();

// 1. Create a new budget
router.post('/', authenticateToken, async (req, res) => {
  let client;
  let transactionStarted = false;
  try {
    const { month, totalBudget } = req.body;

    const monthRegex = /^[1-9]\d{3}-(0[1-9]|1[0-2])$/;

    if (!monthRegex.test(month)) {
      return res.status(400).json({
        message: 'Invalid month format. Use YYYY-MM',
      });
    }

    if (
      typeof totalBudget !== 'number' ||
      !Number.isFinite(totalBudget) ||
      totalBudget < 0
    ) {
      return res.status(400).json({
        message: 'Total budget must be a non-negative number',
      });
    }

    client = await pool.connect();
    await client.query('BEGIN');
    transactionStarted = true;

    const monthDate = `${month}-01`;
    const result = await client.query(
      'INSERT INTO monthly_budgets (month, total_budget, user_id) VALUES ($1, $2, $3) RETURNING id, month, total_budget',
      [monthDate, totalBudget, req.user.userId]
    );

    const newMonthlyBudget = result.rows[0];

    await client.query(
      `INSERT INTO budget_allocations (monthly_budget_id, category_id, allocation_type, amount) VALUES ($1, NULL, 'savings', 0)`,
      [newMonthlyBudget.id]
    );

    await client.query('COMMIT');
    transactionStarted = false;

    return res.status(201).json({
      message: 'Monthly budget created successfully',
      newMonthlyBudget,
    });
  } catch (error) {
    console.error('Failed to create budget:', error);
    if (client && transactionStarted) {
      try {
        await client.query('ROLLBACK');
        transactionStarted = false;
      } catch (rollbackError) {
        console.error('Rollback error:', rollbackError);
      }
    }
    if (error.code === '23505') {
      return res.status(409).json({
        message: 'Monthly budget already exists',
      });
    }
    return res.status(500).json({
      message: 'Internal server error',
    });
  } finally {
    if (client) {
      client.release();
    }
  }
});

// 2. Copy a budget
router.post('/:budgetId/copy', authenticateToken, async (req, res) => {
  let client;
  let transactionStarted = false;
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

    client = await pool.connect();
    await client.query('BEGIN ISOLATION LEVEL REPEATABLE READ');
    transactionStarted = true;

    const sourceBudget = await client.query(
      `SELECT id, user_id, TO_CHAR(month, 'YYYY-MM') AS month, total_budget FROM monthly_budgets WHERE id = $1 AND user_id = $2`,
      [budgetId, req.user.userId]
    );

    if (sourceBudget.rows.length === 0) {
      await client.query('ROLLBACK');
      transactionStarted = false;
      return res.status(404).json({
        message: 'Source budget not found',
      });
    }

    const source = sourceBudget.rows[0];

    if (source.month === month) {
      await client.query('ROLLBACK');
      transactionStarted = false;
      return res.status(400).json({
        message: 'Cannot copy budget to the same month',
      });
    }

    const targetBudget = await client.query(
      'SELECT id FROM monthly_budgets WHERE month = $1 AND user_id = $2',
      [`${month}-01`, req.user.userId]
    );

    if (targetBudget.rows.length > 0) {
      await client.query('ROLLBACK');
      transactionStarted = false;
      return res.status(409).json({
        message: 'Monthly budget already exists',
      });
    }

    const newBudget = await client.query(
      'INSERT INTO monthly_budgets (user_id, month, total_budget) VALUES ($1, $2, $3) RETURNING id, user_id, month, total_budget',
      [req.user.userId, `${month}-01`, source.total_budget]
    );

    const copiedMonthlyBudget = newBudget.rows[0];

    const sourceCategories = await client.query(
      'SELECT id, name FROM categories WHERE monthly_budget_id = $1',
      [source.id]
    );

    const categoryMap = new Map();

    for (const category of sourceCategories.rows) {
      const newCategory = await client.query(
        'INSERT INTO categories (monthly_budget_id, name) VALUES ($1, $2) RETURNING id',
        [copiedMonthlyBudget.id, category.name]
      );

      categoryMap.set(category.id, newCategory.rows[0].id);
    }

    const sourceAllocations = await client.query(
      'SELECT category_id, allocation_type, amount FROM budget_allocations WHERE monthly_budget_id = $1',
      [source.id]
    );

    for (const allocation of sourceAllocations.rows) {
      const newCategoryId = allocation.category_id
        ? categoryMap.get(allocation.category_id)
        : null;

      await client.query(
        'INSERT INTO budget_allocations (monthly_budget_id, category_id, allocation_type, amount) VALUES ($1, $2, $3, $4)',
        [
          copiedMonthlyBudget.id,
          newCategoryId,
          allocation.allocation_type,
          allocation.amount,
        ]
      );
    }

    await client.query('COMMIT');
    transactionStarted = false;

    return res.status(201).json({
      message: 'Budget copied successfully',
      copiedMonthlyBudget,
    });
  } catch (error) {
    console.error('Failed to copy budget:', error);

    if (client && transactionStarted) {
      try {
        await client.query('ROLLBACK');
        transactionStarted = false;
      } catch (rollbackError) {
        console.error('Rollback error:', rollbackError);
      }
    }

    if (error.code === '23505') {
      return res.status(409).json({
        message: 'Monthly budget already exists',
      });
    }

    return res.status(500).json({
      message: 'Internal server error',
    });
  } finally {
    if (client) {
      client.release();
    }
  }
});

// 3. Get all budgets
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT 
        id, 
        TO_CHAR(month, 'YYYY-MM-DD') AS month, 
        total_budget, 
        (
          SELECT COALESCE(SUM(budget_allocations.amount), 0)
          FROM budget_allocations
          JOIN monthly_budgets AS savings_budget
          ON budget_allocations.monthly_budget_id = savings_budget.id
          WHERE savings_budget.user_id = $1
          AND budget_allocations.allocation_type = 'savings'
        ) AS total_savings
      FROM monthly_budgets 
      WHERE user_id = $1 
      ORDER BY month DESC`,
      [req.user.userId]
    );

    const allBudgets = result.rows.map(
      ({ total_savings, ...budget }) => budget
    );

    const totalSavings = Number(result.rows[0].total_savings ?? 0);

    return res.status(200).json({
      message: 'all budgets retrieved successfully',
      allBudgets,
      totalSavings,
    });
  } catch (error) {
    console.error('Failed to fetch all budgets:', error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
});

// 4. Get a specific month budget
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
    console.error('Failed to fetch budget:', error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
});

// 5. Get a specific month budget summary
router.get('/:month/summary', authenticateToken, async (req, res) => {
  try {
    const monthRegex = /^[1-9]\d{3}-(0[1-9]|1[0-2])$/;
    const month = req.params.month;
    if (!monthRegex.test(month)) {
      return res.status(400).json({
        message: 'Invalid month format. Use YYYY-MM',
      });
    }

    const monthDate = `${month}-01`;

    const budgetOwnershipCheck = await pool.query(
      'SELECT id, month, total_budget FROM monthly_budgets WHERE month = $1 AND user_id = $2',
      [monthDate, req.user.userId]
    );

    if (budgetOwnershipCheck.rows.length === 0) {
      return res.status(404).json({
        message: 'Monthly budget not found',
      });
    }

    const monthlyBudgetId = budgetOwnershipCheck.rows[0].id;
    const totalBudget = Number(budgetOwnershipCheck.rows[0].total_budget);

    const allocationsResult = await pool.query(
      'SELECT budget_allocations.allocation_type, budget_allocations.amount,budget_allocations.category_id, categories.name AS category_name, budget_allocations.id AS allocation_id, COALESCE(SUM(spending.amount), 0) AS category_spent FROM budget_allocations LEFT JOIN categories ON budget_allocations.category_id = categories.id LEFT JOIN spending ON budget_allocations.id = spending.allocation_id WHERE budget_allocations.monthly_budget_id = $1 GROUP BY budget_allocations.id, categories.id ORDER BY categories.id ASC',
      [monthlyBudgetId]
    );

    const allocations = allocationsResult.rows;

    const totalAllocated = allocations.reduce(
      (acc, curr) => Number(curr.amount) + acc,
      0
    );

    const totalSpent = allocations.reduce(
      (acc, curr) =>
        curr.allocation_type === 'category'
          ? Number(curr.category_spent) + acc
          : acc,
      0
    );

    const savingsAllocation = allocations.find(
      (allocation) => allocation.allocation_type === 'savings'
    );

    if (!savingsAllocation) {
      throw new Error('Savings allocation not found');
    }

    const plannedSavings = Number(savingsAllocation.amount);

    const remainingBudget = totalBudget - totalSpent;

    const categories = allocations.filter(
      (allocation) => allocation.allocation_type === 'category'
    );

    const categorySummaries = categories.map((category) => {
      const amount = Number(category.amount);
      const categorySpent = Number(category.category_spent);
      const remaining = amount - categorySpent;
      return {
        id: category.category_id,
        allocationId: category.allocation_id,
        categoryName: category.category_name,
        amount,
        categorySpent,
        remaining,
      };
    });

    return res.status(200).json({
      message: 'Dashboard summary retrieved successfully',
      totalBudget,
      totalAllocated,
      totalSpent,
      plannedSavings,
      savingsAllocationId: savingsAllocation.allocation_id,
      remainingBudget,
      categorySummaries,
    });
  } catch (error) {
    console.error('Failed to fetch summary:', error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
});

// 6. Edit a budget
router.patch('/:budgetId', authenticateToken, async (req, res) => {
  try {
    const budgetId = Number(req.params.budgetId);
    const { totalBudget } = req.body;

    if (!Number.isInteger(budgetId) || budgetId <= 0) {
      return res.status(400).json({
        message: 'Invalid monthly budget id',
      });
    }

    if (
      typeof totalBudget !== 'number' ||
      !Number.isFinite(totalBudget) ||
      totalBudget <= 0
    ) {
      return res.status(400).json({
        message: 'Total budget must be a positive number',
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
      [totalBudget, budgetId, req.user.userId]
    );

    const editedBudget = result.rows[0];
    return res.status(200).json({
      message: 'Monthly budget edited successfully',
      editedBudget,
    });
  } catch (error) {
    console.error('Failed to edit budget:', error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
});

export default router;
