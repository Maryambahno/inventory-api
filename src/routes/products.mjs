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

// GET /api/products - get all products
router.get('/products', async (req, res) => {
  try {
    const products = await getAllProducts();
    res.json(products);
  } catch (err) {
    console.error('Error in GET /products:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/products/:id - get a single product by id
router.get('/products/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid product id' });
    }

    const product = await getProductById(id);

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
  } catch (err) {
    console.error('Error in GET /products/:id:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/products - create a new product
router.post('/products', async (req, res) => {
  try {
    const { name, quantity, price, category } = req.body ?? {};

    if (!name || !category) {
      return res
        .status(400)
        .json({ error: 'Name and category are required' });
    }

    const quantityNumber = Number(quantity);
    const priceNumber = Number(price);

    if (!Number.isFinite(quantityNumber) || !Number.isFinite(priceNumber)) {
      return res
        .status(400)
        .json({ error: 'Quantity and price must be valid numbers' });
    }

    const newProduct = await createProduct({
      name,
      quantity: quantityNumber,
      price: priceNumber,
      category,
    });

    res.status(201).json(newProduct);
  } catch (err) {
    console.error('Error in POST /products:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT /api/products/:id - update an existing product
router.put('/products/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid product id' });
    }

    const { name, quantity, price, category } = req.body ?? {};

    let quantityNumber = quantity;
    let priceNumber = price;

    if (quantity !== undefined) {
      quantityNumber = Number(quantity);
      if (!Number.isFinite(quantityNumber)) {
        return res
          .status(400)
          .json({ error: 'Quantity must be a valid number' });
      }
    }

    if (price !== undefined) {
      priceNumber = Number(price);
      if (!Number.isFinite(priceNumber)) {
        return res
          .status(400)
          .json({ error: 'Price must be a valid number' });
      }
    }

    const updated = await updateProduct(id, {
      name,
      quantity: quantityNumber,
      price: priceNumber,
      category,
    });

    if (!updated) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(updated);
  } catch (err) {
    console.error('Error in PUT /products/:id:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /api/products/:id - delete a product
router.delete('/products/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid product id' });
    }

    const deleted = await deleteProduct(id);

    if (!deleted) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.status(204).send();
  } catch (err) {
    console.error('Error in DELETE /products/:id:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
