import pg from 'pg';
// import 'dotenv/config';

import dotenv from 'dotenv';

const { Pool } = pg;
dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// local
// const pool = new Pool({
//   host: process.env.DB_HOST,
//   port: process.env.DB_PORT,
//   database: process.env.DB_NAME,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
// });

pool
  .query('SELECT version()')
  .then(({ rows }) =>
    console.log('Database connected successfully', rows[0].version)
  )
  .catch((error) => console.log('Database connection failed:', error));

pool.on('error', (error) => {
  console.error('Unexpected error on idle PostgreSQL client:', error);
});

export default pool;
