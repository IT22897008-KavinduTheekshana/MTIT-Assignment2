// ============================================================================
// CART SERVICE – Port 3004
// Main entry point. Sets up Express, middleware, Swagger docs, and mounts
// the route files from the routes/ folder.
// ============================================================================

const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');

// Import route modules (each file handles one operation)
const addToCart = require('./routes/addToCart');
const getCartItems = require('./routes/getCartItems');
const updateCartItems = require('./routes/updateCartItems');
const removeCart = require('./routes/removeCart');

const app = express();
const PORT = 3004;

// ── Middleware ───────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Swagger UI ──────────────────────────────────────────────────────────────
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// ── Mount Routes on /cart ───────────────────────────────────────────────────
app.use('/cart', addToCart);          // POST   /cart
app.use('/cart', getCartItems);      // GET    /cart  &  GET /cart/:id
app.use('/cart', updateCartItems);   // PUT    /cart/:id
app.use('/cart', removeCart);        // DELETE /cart/:id

// ── Global Error Handler ────────────────────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error('Cart Service Error:', err.stack);
  res.status(500).json({ error: 'Internal server error in Cart Service' });
});

// ── Start Server ────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Cart Service running on http://localhost:${PORT}`);
  console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
});
