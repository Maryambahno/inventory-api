// src/main.mjs
import express from 'express';
import dotenv from 'dotenv';
import { setupDatabase } from './config/database.mjs';
import productsRoutes from './routes/products.mjs';

dotenv.config();

async function start() {
  try {
    await setupDatabase(); // make sure DB + table exist

    const app = express();
    const port = Number(process.env.APP_PORT) || 3000;

    app.use(express.json());

    // All product routes under /api
    app.use('/api', productsRoutes);

    app.get('/', (req, res) => {
      res.json({ message: 'Inventory API is running' });
    });

    app.listen(port, () => {
      console.log(`✅ Server is running on http://localhost:${port}`);
    });
  } catch (err) {
    console.error('❌ Failed to start server:', err);
    process.exit(1);
  }
}

start();
