import { readFile } from 'node:fs/promises';
import { createPool } from '../src/db.js';

const pool = createPool();
try {
  await pool.query(await readFile(new URL('../db/schema.sql', import.meta.url), 'utf8'));
  console.log('Database is ready.');
} finally {
  await pool.end();
}
