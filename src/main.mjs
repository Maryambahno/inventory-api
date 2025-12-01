// src/main.mjs
import express from 'express';
import { setupDatabase } from './config/database.mjs';
import productsRoutes from './routes/products.mjs';


async function start() {
  // Försök skapa tabellen products (om den inte finns)
  await setupDatabase();

  const app = express();
  const port = Number.parseInt(process.env.APP_PORT) || 3000;

  app.use(express.json());
  app.use('/api', productsRoutes);


  // Test-route för att se att servern lever
  app.get('/', (req, res) => {
    res.json({ message: 'Inventory API är igång 🚀' });
  });

  app.listen(port, () => {
    console.log(`✅ Servern kör på http://localhost:${port}`);
  });
}

// Starta allt
start().catch((err) => {
  console.error('Kunde inte starta servern:', err);
});

