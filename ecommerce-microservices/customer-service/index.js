// ============================================================================
// CUSTOMER SERVICE – Port 3002
// Main entry point. Sets up Express, middleware, Swagger docs, and mounts
// the route files from the routes/ folder.
// ============================================================================

const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');

// Import route modules (each file handles one operation)
const registerCustomer = require('./routes/registerCustomer');
const getCustomers = require('./routes/getCustomers');
const updateCustomer = require('./routes/updateCustomer');
const removeCustomer = require('./routes/removeCustomer');

const app = express();
const PORT = 3002;

// ── Middleware ───────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Swagger UI ──────────────────────────────────────────────────────────────
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// ── Mount Routes on /customers ──────────────────────────────────────────────
app.use('/customers', registerCustomer);   // POST   /customers
app.use('/customers', getCustomers);       // GET    /customers  &  GET /customers/:id
app.use('/customers', updateCustomer);     // PUT    /customers/:id
app.use('/customers', removeCustomer);     // DELETE /customers/:id

// ── Global Error Handler ────────────────────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error('Customer Service Error:', err.stack);
  res.status(500).json({ error: 'Internal server error in Customer Service' });
});

// ── Start Server ────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Customer Service running on http://localhost:${PORT}`);
  console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
});
