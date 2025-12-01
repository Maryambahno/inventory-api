// src/repositories/products.mjs
import { pool } from '../config/database.mjs';

// Hämta alla produkter
export async function getAllProducts() {
  const result = await pool.query('SELECT * FROM products ORDER BY id;');
  return result.rows;
}

// Hämta produkt med ID
export async function getProductById(id) {
  const result = await pool.query('SELECT * FROM products WHERE id = $1;', [id]);
  return result.rows[0] || null;
}

// Skapa ny produkt
export async function createProduct({ name, quantity, price, category }) {
  const result = await pool.query(
    `INSERT INTO products (name, quantity, price, category)
     VALUES ($1, $2, $3, $4)
     RETURNING *;`,
    [name, quantity, price, category]
  );
  return result.rows[0];
}

// Uppdatera produkt
export async function updateProduct(id, { name, quantity, price, category }) {
  const result = await pool.query(
    `UPDATE products
     SET name = COALESCE($1, name),
         quantity = COALESCE($2, quantity),
         price = COALESCE($3, price),
         category = COALESCE($4, category)
     WHERE id = $5
     RETURNING *;`,
    [name, quantity, price, category, id]
  );
  return result.rows[0] || null;
}

// Ta bort produkt
export async function deleteProduct(id) {
  const result = await pool.query('DELETE FROM products WHERE id = $1;', [id]);
  return result.rowCount > 0;
}
