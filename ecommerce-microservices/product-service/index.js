// ============================================================================
// PRODUCT SERVICE – Port 3001
// Main entry point. Sets up Express, middleware, Swagger docs, and mounts
// the CRUD route files from the routes/ folder.
// ============================================================================

const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');

// Import route modules (each file handles one operation)
const addProduct = require('./routes/addProduct');
const getProducts = require('./routes/getProducts');
const updateProduct = require('./routes/updateProduct');
const removeProduct = require('./routes/removeProduct');

const app = express();
const PORT = 3001;

// ── Middleware ───────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Swagger UI ──────────────────────────────────────────────────────────────
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// ── Mount Routes on /products ───────────────────────────────────────────────
app.use('/products', addProduct);       // POST   /products
app.use('/products', getProducts);      // GET    /products  &  GET /products/:id
app.use('/products', updateProduct);    // PUT    /products/:id
app.use('/products', removeProduct);    // DELETE /products/:id

// ── Global Error Handler ────────────────────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error('Product Service Error:', err.stack);
  res.status(500).json({ error: 'Internal server error in Product Service' });
});

// ── Start Server ────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Product Service running on http://localhost:${PORT}`);
  console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
});
