// ============================================================================
// CUSTOMER SERVICE – Swagger Configuration
// Contains OpenAPI spec definition and component schemas.
// ============================================================================

const swaggerJsdoc = require('swagger-jsdoc');

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Customer Service API',
      version: '1.0.0',
      description:
        'Microservice responsible for managing customer accounts on the E-commerce platform. Supports full CRUD operations on customers.'
    },
    servers: [{ url: 'http://localhost:3002', description: 'Customer Service (direct)' }],
    components: {
      schemas: {
        Customer: {
          type: 'object',
          properties: {
            id: { type: 'string', description: 'Auto-generated unique identifier', example: 'c1' },
            firstName: { type: 'string', example: 'Alice' },
            lastName: { type: 'string', example: 'Johnson' },
            email: { type: 'string', format: 'email', example: 'alice.johnson@example.com' },
            phone: { type: 'string', example: '+1-555-0101' },
            address: { type: 'string', example: '123 Maple Street, Springfield, IL 62704' },
            createdAt: { type: 'string', format: 'date-time' }
          }
        },
        CustomerInput: {
          type: 'object',
          required: ['firstName', 'lastName', 'email'],
          properties: {
            firstName: { type: 'string', example: 'Frank' },
            lastName: { type: 'string', example: 'Garcia' },
            email: { type: 'string', format: 'email', example: 'frank.garcia@example.com' },
            phone: { type: 'string', example: '+1-555-0106' },
            address: { type: 'string', example: '111 Elm Street, Seattle, WA 98101' }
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
