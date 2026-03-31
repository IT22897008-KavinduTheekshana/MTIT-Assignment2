// ============================================================================
// ORDER SERVICE – Swagger Configuration
// Contains OpenAPI spec definition and component schemas.
// ============================================================================

const swaggerJsdoc = require('swagger-jsdoc');

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Order Service API',
      version: '1.0.0',
      description:
        'Microservice responsible for managing orders on the E-commerce platform. Supports full CRUD operations on orders.'
    },
    servers: [{ url: 'http://localhost:3003', description: 'Order Service (direct)' }],
    components: {
      schemas: {
        OrderItem: {
          type: 'object',
          properties: {
            productId: { type: 'string', example: 'p1' },
            productName: { type: 'string', example: 'Wireless Bluetooth Headphones' },
            quantity: { type: 'integer', example: 1 },
            price: { type: 'number', example: 79.99 }
          }
        },
        Order: {
          type: 'object',
          properties: {
            id: { type: 'string', example: 'o1' },
            customerId: { type: 'string', example: 'c1' },
            items: { type: 'array', items: { $ref: '#/components/schemas/OrderItem' } },
            totalAmount: { type: 'number', example: 129.97 },
            status: { type: 'string', enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'], example: 'pending' },
            createdAt: { type: 'string', format: 'date-time' }
          }
        },
        OrderInput: {
          type: 'object',
          required: ['customerId', 'items'],
          properties: {
            customerId: { type: 'string', example: 'c2' },
            items: { type: 'array', items: { $ref: '#/components/schemas/OrderItem' } },
            status: { type: 'string', enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'], example: 'pending' }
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
