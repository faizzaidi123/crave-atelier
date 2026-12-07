import app, { ensureInitialized } from './app.js';

const PORT = process.env.PORT || 5000;

ensureInitialized().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Crave Atelier API Server running on http://localhost:${PORT}`);
  });
});
