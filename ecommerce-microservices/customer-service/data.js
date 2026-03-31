// ============================================================================
// CUSTOMER SERVICE – In-Memory Data Store
// Contains the customer array and sample data.
// This module is shared across all route files.
// ============================================================================

const customers = [
  {
    id: 'c1',
    firstName: 'Alice',
    lastName: 'Johnson',
    email: 'alice.johnson@example.com',
    phone: '+1-555-0101',
    address: '123 Maple Street, Springfield, IL 62704',
    createdAt: new Date().toISOString()
  },
  {
    id: 'c2',
    firstName: 'Bob',
    lastName: 'Smith',
    email: 'bob.smith@example.com',
    phone: '+1-555-0102',
    address: '456 Oak Avenue, Portland, OR 97201',
    createdAt: new Date().toISOString()
  },
  {
    id: 'c3',
    firstName: 'Carol',
    lastName: 'Williams',
    email: 'carol.williams@example.com',
    phone: '+1-555-0103',
    address: '789 Pine Road, Austin, TX 73301',
    createdAt: new Date().toISOString()
  },
  {
    id: 'c4',
    firstName: 'David',
    lastName: 'Brown',
    email: 'david.brown@example.com',
    phone: '+1-555-0104',
    address: '321 Cedar Lane, Denver, CO 80201',
    createdAt: new Date().toISOString()
  },
  {
    id: 'c5',
    firstName: 'Eva',
    lastName: 'Martinez',
    email: 'eva.martinez@example.com',
    phone: '+1-555-0105',
    address: '654 Birch Boulevard, Miami, FL 33101',
    createdAt: new Date().toISOString()
  }
];

module.exports = customers;
