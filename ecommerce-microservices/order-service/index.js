// ============================================================================
// ORDER SERVICE – Port 3003
// Main entry point. Sets up Express, middleware, Swagger docs, and mounts
// the route files from the routes/ folder.
// ============================================================================

const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');

// Import route modules (each file handles one operation)
const placeOrder = require('./routes/placeOrder');
const getOrders = require('./routes/getOrders');
const updateOrder = require('./routes/updateOrder');
const cancelOrder = require('./routes/cancelOrder');

const app = express();
const PORT = 3003;

// ── Middleware ───────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Swagger UI ──────────────────────────────────────────────────────────────
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// ── Mount Routes on /orders ─────────────────────────────────────────────────
app.use('/orders', placeOrder);     // POST   /orders
app.use('/orders', getOrders);      // GET    /orders  &  GET /orders/:id
app.use('/orders', updateOrder);    // PUT    /orders/:id
app.use('/orders', cancelOrder);    // DELETE /orders/:id

// ── Global Error Handler ────────────────────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error('Order Service Error:', err.stack);
  res.status(500).json({ error: 'Internal server error in Order Service' });
});

// ── Start Server ────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Order Service running on http://localhost:${PORT}`);
  console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
});
