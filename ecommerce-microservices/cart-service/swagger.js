// ============================================================================
// CART SERVICE – Swagger Configuration
// Contains OpenAPI spec definition and component schemas.
// ============================================================================

const swaggerJsdoc = require('swagger-jsdoc');

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Cart Service API',
      version: '1.0.0',
      description:
        'Microservice responsible for managing shopping carts on the E-commerce platform. Supports full CRUD operations on carts.'
    },
    servers: [{ url: 'http://localhost:3004', description: 'Cart Service (direct)' }],
    components: {
      schemas: {
        CartItem: {
          type: 'object',
          properties: {
            productId: { type: 'string', example: 'p2' },
            productName: { type: 'string', example: 'Organic Green Tea (100 bags)' },
            quantity: { type: 'integer', example: 2 },
            price: { type: 'number', example: 14.99 }
          }
        },
        Cart: {
          type: 'object',
          properties: {
            id: { type: 'string', example: 'cart1' },
            customerId: { type: 'string', example: 'c1' },
            items: { type: 'array', items: { $ref: '#/components/schemas/CartItem' } },
            totalAmount: { type: 'number', example: 119.97 },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        CartInput: {
          type: 'object',
          required: ['customerId', 'items'],
          properties: {
            customerId: { type: 'string', example: 'c4' },
            items: { type: 'array', items: { $ref: '#/components/schemas/CartItem' } }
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
  apis: ['./routes/*.js']
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

module.exports = swaggerSpec;
