// src/routes/products.mjs
import express from 'express';
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../repositories/products.mjs';

const router = express.Router();

// GET /api/products
router.get('/products', async (req, res) => {
  const products = await getAllProducts();
  res.json(products);
});

// GET /api/products/:id
router.get('/products/:id', async (req, res) => {
  const id = Number(req.params.id);
  const product = await getProductById(id);

  if (!product) {
    return res.status(404).json({ error: 'Produkten hittades inte' });
  }

  res.json(product);
});

// POST /api/products
router.post('/products', async (req, res) => {
  const { name, quantity, price, category } = req.body;

  if (!name || quantity == null || price == null || !category) {
    return res.status(400).json({ error: 'Alla fält krävs' });
  }

  const newProduct = await createProduct({
    name,
    quantity,
    price,
    category,
  });

  res.status(201).json(newProduct);
});

// PUT /api/products/:id
router.put('/products/:id', async (req, res) => {
  const id = Number(req.params.id);

  const updated = await updateProduct(id, req.body);
  if (!updated) {
    return res.status(404).json({ error: 'Produkten hittades inte' });
  }

  res.json(updated);
});

// DELETE /api/products/:id
router.delete('/products/:id', async (req, res) => {
  const id = Number(req.params.id);

  const deleted = await deleteProduct(id);
  if (!deleted) {
    return res.status(404).json({ error: 'Produkten hittades inte' });
  }

  res.status(204).send();
});

export default router;
