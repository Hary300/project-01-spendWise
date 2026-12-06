import pool from './database.js';

try {
  const result = await pool.query('SELECT NOW()');
  console.log('Database connected successfully!');
  console.log('Database time: ', result.rows[0].now);
} catch (error) {
  console.log('Database connection failed: ', error.message);
} finally {
  await pool.end();
}
