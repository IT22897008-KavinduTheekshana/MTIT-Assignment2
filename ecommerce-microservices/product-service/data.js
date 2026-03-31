// ============================================================================
// PRODUCT SERVICE – In-Memory Data Store
// Contains the product array and sample data.
// This module is shared across all route files.
// ============================================================================

const products = [
  {
    id: 'p1',
    name: 'Wireless Bluetooth Headphones',
    description: 'Over-ear noise-cancelling headphones with 30-hour battery life',
    price: 79.99,
    category: 'Electronics',
    stock: 150,
    createdAt: new Date().toISOString()
  },
  {
    id: 'p2',
    name: 'Organic Green Tea (100 bags)',
    description: 'Premium Japanese sencha green tea, individually wrapped',
    price: 14.99,
    category: 'Groceries',
    stock: 500,
    createdAt: new Date().toISOString()
  },
  {
    id: 'p3',
    name: 'Running Shoes – UltraBoost',
    description: 'Lightweight running shoes with responsive cushioning',
    price: 129.99,
    category: 'Footwear',
    stock: 75,
    createdAt: new Date().toISOString()
  },
  {
    id: 'p4',
    name: 'Stainless Steel Water Bottle',
    description: '750 ml vacuum-insulated bottle, keeps drinks cold 24 hrs',
    price: 24.99,
    category: 'Accessories',
    stock: 300,
    createdAt: new Date().toISOString()
  },
  {
    id: 'p5',
    name: 'Mechanical Keyboard RGB',
    description: 'Full-size mechanical keyboard with Cherry MX switches and RGB back-lighting',
    price: 89.99,
    category: 'Electronics',
    stock: 120,
    createdAt: new Date().toISOString()
  }
];

module.exports = products;
