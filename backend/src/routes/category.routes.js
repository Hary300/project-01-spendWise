import express from 'express';
import pool from '../config/database.js';
import authenticateToken from '../middleware/auth.middleware.js';

const router = express.Router();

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

    const { name } = req.body;

    if (typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({
        message: 'Category name is required',
      });
    }

    const result = await pool.query(
      'INSERT INTO categories (monthly_budget_id, name) VALUES ($1, $2) RETURNING id, monthly_budget_id, name',
      [monthlyBudgetId, name.trim()]
    );

    const newCategory = result.rows[0];
    return res.status(201).json({
      message: 'Category created successfully',
      newCategory,
    });
  } catch (error) {
    console.error('Failed to create category:', error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
});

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
      'SELECT * FROM categories WHERE monthly_budget_id = $1',
      [monthlyBudgetId]
    );

    return res.status(200).json({
      message: 'Categories retrieved successfully',
      categories: result.rows,
    });
  } catch (error) {
    console.error('Failed to fetch categories:', error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
});

router.patch(
  '/:monthlyBudgetId/:categoryId',
  authenticateToken,
  async (req, res) => {
    try {
      const monthlyBudgetId = Number(req.params.monthlyBudgetId);
      const categoryId = Number(req.params.categoryId);

      if (
        !Number.isInteger(monthlyBudgetId) ||
        !Number.isInteger(categoryId) ||
        monthlyBudgetId <= 0 ||
        categoryId <= 0
      ) {
        return res.status(400).json({
          message: 'Invalid monthly budget id or category id',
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

      const { name } = req.body;

      if (typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({
          message: 'Category name is required',
        });
      }

      const result = await pool.query(
        'UPDATE categories SET name = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 AND monthly_budget_id = $3 RETURNING id, monthly_budget_id, name, updated_at',
        [name.trim(), categoryId, monthlyBudgetId]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({
          message: 'Category not found',
        });
      }

      const updatedCategory = result.rows[0];

      return res.status(200).json({
        message: 'Category updated successfully',
        updatedCategory,
      });
    } catch (error) {
      console.error('Failed to update category:', error);

      return res.status(500).json({
        message: 'Internal server error',
      });
    }
  }
);

router.delete(
  '/:monthlyBudgetId/:categoryId',
  authenticateToken,
  async (req, res) => {
    try {
      const monthlyBudgetId = Number(req.params.monthlyBudgetId);
      const categoryId = Number(req.params.categoryId);

      if (
        !Number.isInteger(monthlyBudgetId) ||
        !Number.isInteger(categoryId) ||
        monthlyBudgetId <= 0 ||
        categoryId <= 0
      ) {
        return res.status(400).json({
          message: 'Invalid monthly budget id or category id',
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
        'DELETE FROM categories WHERE id = $1 AND monthly_budget_id = $2 RETURNING id, monthly_budget_id, name',
        [categoryId, monthlyBudgetId]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({
          message: 'Category not found',
        });
      }

      const deletedCategory = result.rows[0];
      return res.status(200).json({
        message: 'Category deleted successfully',
        deletedCategory,
      });
    } catch (error) {
      console.error('Failed to delete category:', error);

      return res.status(500).json({
        message: 'Internal server error',
      });
    }
  }
);

export default router;
