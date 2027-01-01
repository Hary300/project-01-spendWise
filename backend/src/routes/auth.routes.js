import express from 'express';
import argon2 from 'argon2';
import pool from '../config/database.js';
import jwt from 'jsonwebtoken';
import authenticateToken from './../middleware/auth.middleware.js';
import { rateLimit } from 'express-rate-limit';

const router = express.Router();

const registerLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: {
    message: 'Too many registration attempts. Please try again later.',
  },
  standardHeaders: 'draft-8',
  legacyHeaders: false,
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: {
    message: 'Too many login attempts. Please try again later.',
  },
  standardHeaders: 'draft-8',
  legacyHeaders: false,
});

const supportedCurrencies = ['IDR', 'USD', 'EUR', 'JPY', 'MYR', 'SGD'];

const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: '10s',
    algorithm: 'HS256',
  });
};

router.get('/me', authenticateToken, async (req, res) => {
  try {
    const id = req.user.userId;

    const result = await pool.query(
      'SELECT id, username, email, currency FROM users WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'User not found',
      });
    }

    const user = result.rows[0];

    return res.status(200).json({
      message: 'User retrieved successfully',
      user,
    });
  } catch (error) {
    console.error('Failed to fetch user:', error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
});

router.post('/register', registerLimiter, async (req, res) => {
  try {
    const { username, email, password } = req.body ?? {};

    if (
      typeof username !== 'string' ||
      typeof email !== 'string' ||
      typeof password !== 'string'
    ) {
      return res.status(400).json({
        message: 'Username, email and password must be provided as strings',
      });
    }

    const cleanUsername = username.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanUsername || !cleanEmail || !password.trim()) {
      return res.status(400).json({
        message: 'Username, email and password are required',
      });
    }

    if (cleanUsername.length > 20) {
      return res.status(400).json({
        message: 'Username should not be more than 20 characters',
      });
    }

    if (cleanEmail.length > 255) {
      return res.status(400).json({
        message: 'Email must not exceed 255 characters',
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(cleanEmail)) {
      return res.status(400).json({
        message: 'Invalid email format',
      });
    }

    if (password.length < 8 || password.length > 128) {
      return res.status(400).json({
        message: 'Password must be between 8 and 128 characters',
      });
    }

    const passwordHash = await argon2.hash(password);

    const result = await pool.query(
      `INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id, username, email, currency`,
      [cleanUsername, cleanEmail, passwordHash]
    );

    const user = result.rows[0];

    const token = generateToken(user.id);

    return res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        currency: user.currency,
      },
    });
  } catch (error) {
    console.error('Failed to register:', error);

    if (error.code === '23505') {
      return res.status(409).json({
        message: 'Username or email already registered',
      });
    }

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
});

router.post('/login', loginLimiter, async (req, res) => {
  try {
    const { email, password } = req.body ?? {};

    if (typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({
        message: 'Email and password must be provided as strings',
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password.trim()) {
      return res.status(400).json({
        message: 'Email and password are required',
      });
    }

    if (cleanEmail.length > 255) {
      return res.status(400).json({
        message: 'Email must not exceed 255 characters',
      });
    }

    const result = await pool.query(
      'SELECT id, username, email, password_hash, currency FROM users WHERE email = $1',
      [cleanEmail]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        message: 'Invalid email or password',
      });
    }

    const user = result.rows[0];

    const isPasswordValid = await argon2.verify(user.password_hash, password);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: 'Invalid email or password',
      });
    }

    const token = generateToken(user.id);

    return res.status(200).json({
      message: 'User logged in successfully',
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        currency: user.currency,
      },
    });
  } catch (error) {
    console.error('Failed to login:', error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
});

router.patch('/username', authenticateToken, async (req, res) => {
  try {
    const { username } = req.body ?? {};

    if (typeof username !== 'string') {
      return res.status(400).json({
        message: 'Username must be provided as a string',
      });
    }

    const cleanUsername = username.trim();

    if (!cleanUsername) {
      return res.status(400).json({
        message: 'Username is required',
      });
    }

    if (cleanUsername.length > 20) {
      return res.status(400).json({
        message: 'Username should not be more than 20 characters',
      });
    }

    const result = await pool.query(
      'UPDATE users SET username = $1 WHERE id = $2 RETURNING id, username, email, currency',
      [cleanUsername, req.user.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'User not found',
      });
    }

    const user = result.rows[0];

    return res.status(200).json({
      message: 'Username edited successfully',
      user,
    });
  } catch (error) {
    console.error('Error editing username:', error);

    if (error.code === '23505') {
      return res.status(409).json({
        message: 'Username already taken',
      });
    }

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
});

router.patch('/currency', authenticateToken, async (req, res) => {
  try {
    const { currency } = req.body ?? {};

    if (
      typeof currency !== 'string' ||
      !supportedCurrencies.includes(currency)
    ) {
      return res.status(400).json({
        message: 'Unsupported currency',
      });
    }

    const result = await pool.query(
      'UPDATE users SET currency = $1 WHERE id = $2 RETURNING id, username, email, currency',
      [currency, req.user.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'User not found',
      });
    }

    const user = result.rows[0];

    return res.status(200).json({
      message: 'Currency edited successfully',
      user,
    });
  } catch (error) {
    console.error('Error editing currency:', error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
});

export default router;
