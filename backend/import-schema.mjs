import pg from 'pg';
import dotenv from 'dotenv';
import fs from 'node:fs/promises';

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function importSchema() {
  try {
    const sql = await fs.readFile(
      'D:/web-programming/database_backup/spendwise_schema_for_prisma.sql',
      'utf8'
    );

    await pool.query(sql);

    console.log('Schema imported successfully!');
  } catch (error) {
    console.error('Schema import failed:', error.message);
  } finally {
    await pool.end();
  }
}

importSchema();
