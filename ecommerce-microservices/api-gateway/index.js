// ============================================================================
// API GATEWAY – Port 3000
// ============================================================================
//
// WHY do we need an API Gateway?
//
// 1. SINGLE ENTRY-POINT
//    Without a gateway, clients (browsers, mobile apps) would need to know
//    the individual host & port of every microservice.  The gateway exposes
//    ONE address (http://localhost:3000) that fans-out to the correct service.
//
// 2. NO CORS ISSUES
//    Browsers enforce the Same-Origin Policy.  If the front-end is served
//    from port 5173 (Vite, React, etc.) and each microservice lives on a
//    different port, you'd need per-service CORS configuration.  The gateway
//    acts as the single origin the front-end talks to, eliminating
//    cross-origin headaches.
//
// 3. CENTRALISED ROUTING & CONCERNS
//    Authentication, rate-limiting, logging, and request transformation can
//    all live in one place instead of being duplicated across services.
//
// 4. LOOSE COUPLING
//    Services can be moved, scaled, or replaced without the client ever
//    knowing – only the gateway's proxy table needs updating.
//
// ============================================================================

const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = 3000;

// ── Middleware ───────────────────────────────────────────────────────────────
app.use(cors());

// ── Service Registry ────────────────────────────────────────────────────────
// Maps URL prefixes to downstream microservices.
const services = [
  {
    route: '/products',
    target: 'http://localhost:3001',
    name: 'Product Service',
    port: 3001
  },
  {
    route: '/customers',
    target: 'http://localhost:3002',
    name: 'Customer Service',
    port: 3002
  },
  {
    route: '/orders',
    target: 'http://localhost:3003',
    name: 'Order Service',
    port: 3003
  },
  {
    route: '/cart',
    target: 'http://localhost:3004',
    name: 'Cart Service',
    port: 3004
  }
];

// ── Proxy Rules ─────────────────────────────────────────────────────────────
// For each service, create a proxy that forwards matching requests.
services.forEach(({ route, target, name }) => {
  app.use(
    route,
    createProxyMiddleware({
      target,
      changeOrigin: true,
      // Log proxied requests for debugging
      onProxyReq: (_proxyReq, req) => {
        console.log(`[Gateway] ${req.method} ${req.originalUrl}  →  ${target}${req.originalUrl}`);
      },
      onError: (err, _req, res) => {
        console.error(`[Gateway] Proxy error for ${name}:`, err.message);
        res.status(502).json({
          error: `${name} is unavailable`,
          details: err.message
        });
      }
    })
  );
});

// ── Root Endpoint ─ Service Directory ────────────────────────────────────────
app.get('/', (_req, res) => {
  res.json({
    message: 'E-Commerce API Gateway',
    version: '1.0.0',
    gateway: `http://localhost:${PORT}`,
    services: services.map((s) => ({
      name: s.name,
      gatewayRoute: `http://localhost:${PORT}${s.route}`,
      nativeUrl: s.target,
      swaggerDocs: `${s.target}/api-docs`
    })),
    availableEndpoints: {
      products: {
        'GET    /products': 'List all products',
        'GET    /products/:id': 'Get product by ID',
        'POST   /products': 'Create a product',
        'PUT    /products/:id': 'Update a product',
        'DELETE /products/:id': 'Delete a product'
      },
      customers: {
        'GET    /customers': 'List all customers',
        'GET    /customers/:id': 'Get customer by ID',
        'POST   /customers': 'Create a customer',
        'PUT    /customers/:id': 'Update a customer',
        'DELETE /customers/:id': 'Delete a customer'
      },
      orders: {
        'GET    /orders': 'List all orders',
        'GET    /orders/:id': 'Get order by ID',
        'POST   /orders': 'Create an order',
        'PUT    /orders/:id': 'Update an order',
        'DELETE /orders/:id': 'Delete an order'
      },
      cart: {
        'GET    /cart': 'List all carts',
        'GET    /cart/:id': 'Get cart by ID',
        'POST   /cart': 'Create a cart',
        'PUT    /cart/:id': 'Update a cart',
        'DELETE /cart/:id': 'Delete a cart'
      }
    }
  });
});

// ── Start Server ────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀  API Gateway running on http://localhost:${PORT}\n`);
  console.log('Proxying to:');
  services.forEach((s) => {
    console.log(`  ${s.route.padEnd(12)} →  ${s.target}  (${s.name})`);
  });
  console.log();
});
