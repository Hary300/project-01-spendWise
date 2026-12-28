import express from 'express';
import pool from '../config/database.js';
import authenticateToken from '../middleware/auth.middleware.js';

const router = express.Router();

router.post(
  '/:monthlyBudgetId/:allocationId',
  authenticateToken,
  async (req, res) => {
    let client;
    let transactionStarted = false;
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

      const { amount, spendingDate } = req.body;

      if (
        typeof amount !== 'number' ||
        !Number.isFinite(amount) ||
        amount <= 0
      ) {
        return res.status(400).json({
          message: 'Amount must be a positive number',
        });
      }

      const dateRegex = /^[1-9]\d{3}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

      if (typeof spendingDate !== 'string' || !dateRegex.test(spendingDate)) {
        return res.status(400).json({
          message: 'Invalid spending date. Use YYYY-MM-DD',
        });
      }

      const parsedDate = new Date(`${spendingDate}T00:00:00.000Z`);

      if (
        Number.isNaN(parsedDate.getTime()) ||
        parsedDate.toISOString().slice(0, 10) !== spendingDate
      ) {
        return res.status(400).json({
          message: 'Invalid spending date. Use YYYY-MM-DD',
        });
      }

      client = await pool.connect();
      await client.query('BEGIN');
      transactionStarted = true;

      const budgetOwnershipCheck = await client.query(
        `SELECT id, TO_CHAR(month, 'YYYY-MM') AS month FROM monthly_budgets WHERE id = $1 AND user_id = $2 FOR UPDATE`,
        [monthlyBudgetId, req.user.userId]
      );

      if (budgetOwnershipCheck.rows.length === 0) {
        await client.query('ROLLBACK');
        transactionStarted = false;

        return res.status(404).json({
          message: 'Monthly budget not found',
        });
      }

      const budgetMonth = budgetOwnershipCheck.rows[0].month;

      const spendingMonth = spendingDate.slice(0, 7);

      if (budgetMonth !== spendingMonth) {
        await client.query('ROLLBACK');
        transactionStarted = false;

        return res.status(400).json({
          message: 'Spending date must be within the selected budget month',
        });
      }

      const allocationOwnershipCheck = await client.query(
        `SELECT id FROM budget_allocations WHERE id = $1 AND monthly_budget_id = $2 AND allocation_type = 'category'`,
        [allocationId, monthlyBudgetId]
      );

      if (allocationOwnershipCheck.rows.length === 0) {
        await client.query('ROLLBACK');
        transactionStarted = false;

        return res.status(404).json({
          message: 'Category allocation not found',
        });
      }

      const result = await client.query(
        `INSERT INTO spending (allocation_id, amount, spending_date) VALUES ($1, $2, $3) RETURNING id, allocation_id, amount, TO_CHAR(spending_date, 'YYYY-MM-DD') AS spending_date, created_at`,
        [allocationId, amount, spendingDate]
      );

      const addedSpending = result.rows[0];

      await client.query('COMMIT');
      transactionStarted = false;

      return res.status(201).json({
        message: 'Spending added successfully',
        addedSpending,
      });
    } catch (error) {
      console.error('Failed to add spending:', error);

      if (client && transactionStarted) {
        try {
          await client.query('ROLLBACK');
          transactionStarted = false;
        } catch (rollbackError) {
          console.error('Rollback error:', rollbackError);
        }
      }

      return res.status(500).json({
        message: 'Internal server error',
      });
    } finally {
      if (client) {
        client.release();
      }
    }
  }
);

router.delete(
  '/:monthlyBudgetId/:allocationId/:spendingId',
  authenticateToken,
  async (req, res) => {
    let client;
    let transactionStarted = false;
    try {
      const monthlyBudgetId = Number(req.params.monthlyBudgetId);
      const allocationId = Number(req.params.allocationId);
      const spendingId = Number(req.params.spendingId);

      if (
        !Number.isInteger(monthlyBudgetId) ||
        !Number.isInteger(allocationId) ||
        !Number.isInteger(spendingId) ||
        monthlyBudgetId <= 0 ||
        allocationId <= 0 ||
        spendingId <= 0
      ) {
        return res.status(400).json({
          message: 'Invalid monthly budget id, allocation id, or spending id',
        });
      }

      client = await pool.connect();
      await client.query('BEGIN');
      transactionStarted = true;

      const budgetOwnershipCheck = await client.query(
        'SELECT id FROM monthly_budgets WHERE id = $1 AND user_id = $2 FOR UPDATE',
        [monthlyBudgetId, req.user.userId]
      );

      if (budgetOwnershipCheck.rows.length === 0) {
        await client.query('ROLLBACK');
        transactionStarted = false;

        return res.status(404).json({
          message: 'Monthly budget not found',
        });
      }

      const allocationOwnershipCheck = await client.query(
        `SELECT id FROM budget_allocations WHERE id = $1 AND monthly_budget_id = $2 AND allocation_type = 'category'`,
        [allocationId, monthlyBudgetId]
      );

      if (allocationOwnershipCheck.rows.length === 0) {
        await client.query('ROLLBACK');
        transactionStarted = false;

        return res.status(404).json({
          message: 'Category allocation not found',
        });
      }

      const result = await client.query(
        'DELETE FROM spending WHERE id = $1 AND allocation_id = $2 RETURNING id, amount',
        [spendingId, allocationId]
      );

      if (result.rows.length === 0) {
        await client.query('ROLLBACK');
        transactionStarted = false;

        return res.status(404).json({
          message: 'Spending not found',
        });
      }

      const deletedSpending = result.rows[0];

      await client.query('COMMIT');
      transactionStarted = false;

      return res.status(200).json({
        message: 'Spending undone successfully',
        deletedSpending,
      });
    } catch (error) {
      console.error('Failed to undo spending:', error);
      if (client && transactionStarted) {
        try {
          await client.query('ROLLBACK');
          transactionStarted = false;
        } catch (rollbackError) {
          console.error('Rollback error:', rollbackError);
        }
      }

      return res.status(500).json({
        message: 'Internal server error',
      });
    } finally {
      if (client) {
        client.release();
      }
    }
  }
);

export default router;
