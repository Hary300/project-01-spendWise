import express from 'express';
import argon2 from 'argon2';
import pool from '../config/database.js';

const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password are required',
      });
    }

    const passwordHash = await argon2.hash(password);

    const result = await pool.query(
      'INSERT INTO users(email, password_hash) VALUES ($1, $2) RETURNING id, email',
      [email, passwordHash]
    );

    const user = result.rows[0];

    return res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: user.id,
        email: user.email,
      },
    });
  } catch (error) {
    console.error('Registration error: ', error);

    if (error.code === '23505') {
      return res.status(409).json({
        message: 'Email is already registered',
      });
    }

    res.status(500).json({
      message: 'Internal server error',
    });
  }
});

export default router;
