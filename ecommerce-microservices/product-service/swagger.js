// ============================================================================
// PRODUCT SERVICE – Swagger Configuration
// Contains OpenAPI spec definition and component schemas.
// ============================================================================

const swaggerJsdoc = require('swagger-jsdoc');

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Product Service API',
      version: '1.0.0',
      description:
        'Microservice responsible for managing the product catalogue of the E-commerce platform. Supports full CRUD operations on products.'
    },
    servers: [{ url: 'http://localhost:3001', description: 'Product Service (direct)' }],
    components: {
      schemas: {
        Product: {
          type: 'object',
          properties: {
            id: { type: 'string', description: 'Auto-generated unique identifier', example: 'p1' },
            name: { type: 'string', description: 'Product name', example: 'Wireless Bluetooth Headphones' },
            description: { type: 'string', description: 'Detailed product description', example: 'Over-ear noise-cancelling headphones with 30-hour battery life' },
            price: { type: 'number', format: 'float', description: 'Product price in USD', example: 79.99 },
            category: { type: 'string', description: 'Product category', example: 'Electronics' },
            stock: { type: 'integer', description: 'Available stock quantity', example: 150 },
            createdAt: { type: 'string', format: 'date-time', description: 'Timestamp when the product was created' }
          }
        },
        ProductInput: {
          type: 'object',
          required: ['name', 'price'],
          properties: {
            name: { type: 'string', example: 'USB-C Hub Adapter' },
            description: { type: 'string', example: '7-in-1 USB-C hub with HDMI, USB 3.0, SD card reader' },
            price: { type: 'number', example: 34.99 },
            category: { type: 'string', example: 'Electronics' },
            stock: { type: 'integer', example: 200 }
          }
        },
        Error: {
          type: 'object',
          properties: {
            error: { type: 'string' }
          }
        }
      }
    }
  },
  apis: ['./routes/*.js'] // scan all route files for JSDoc annotations
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

module.exports = swaggerSpec;
