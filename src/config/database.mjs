// src/config/database.mjs
import dotenv from 'dotenv';
import { Pool } from 'pg';

// Läs in .env-filen
dotenv.config();

// Skapa en connection pool till PostgreSQL
export const pool = new Pool({
  host: process.env.DATABASE_HOST,
  port: Number.parseInt(process.env.DATABASE_PORT),
  database: process.env.DATABASE_NAME,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
});

// Funktion som skapar tabellen "products" om den inte finns
export async function setupDatabase() {
  const createProductsTable = `
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      quantity INTEGER NOT NULL DEFAULT 0,
      price NUMERIC(12,2) NOT NULL,
      category TEXT NOT NULL
    );
  `;

  const client = await pool.connect();
  try {
    await client.query(createProductsTable);
    console.log(' Tabell "products" är redo');
  } catch (err) {
    console.error(' Fel när tabellen skulle skapas:', err);
    throw err;
  } finally {
    client.release();
  }
}
