// src/repositories/products.mjs
import { pool } from '../config/database.mjs';

// Get all products
export async function getAllProducts() {
  const result = await pool.query('SELECT * FROM products ORDER BY id;');
  return result.rows;
}

// Get one product by id
export async function getProductById(id) {
  const result = await pool.query('SELECT * FROM products WHERE id = $1;', [
    id,
  ]);
  return result.rows[0] || null;
}

// Create a new product
export async function createProduct({ name, quantity, price, category }) {
  const result = await pool.query(
    `INSERT INTO products (name, quantity, price, category)
     VALUES ($1, $2, $3, $4)
     RETURNING *;`,
    [name, quantity, price, category]
  );
  return result.rows[0];
}

// Update product (partial update)
export async function updateProduct(id, { name, quantity, price, category }) {
  const result = await pool.query(
    `UPDATE products
     SET
       name     = COALESCE($1, name),
       quantity = COALESCE($2, quantity),
       price    = COALESCE($3, price),
       category = COALESCE($4, category)
     WHERE id = $5
     RETURNING *;`,
    [name, quantity, price, category, id]
  );
  return result.rows[0] || null;
}

// Delete product
export async function deleteProduct(id) {
  const result = await pool.query('DELETE FROM products WHERE id = $1;', [id]);
  return result.rowCount > 0;
}
