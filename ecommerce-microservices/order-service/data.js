// ============================================================================
// ORDER SERVICE – In-Memory Data Store
// Contains the order array and sample data.
// This module is shared across all route files.
// ============================================================================

const orders = [
  {
    id: 'o1',
    customerId: 'c1',
    items: [
      { productId: 'p1', productName: 'Wireless Bluetooth Headphones', quantity: 1, price: 79.99 },
      { productId: 'p4', productName: 'Stainless Steel Water Bottle', quantity: 2, price: 24.99 }
    ],
    totalAmount: 129.97,
    status: 'delivered',
    createdAt: new Date().toISOString()
  },
  {
    id: 'o2',
    customerId: 'c2',
    items: [
      { productId: 'p3', productName: 'Running Shoes – UltraBoost', quantity: 1, price: 129.99 }
    ],
    totalAmount: 129.99,
    status: 'shipped',
    createdAt: new Date().toISOString()
  },
  {
    id: 'o3',
    customerId: 'c3',
    items: [
      { productId: 'p2', productName: 'Organic Green Tea (100 bags)', quantity: 3, price: 14.99 },
      { productId: 'p5', productName: 'Mechanical Keyboard RGB', quantity: 1, price: 89.99 }
    ],
    totalAmount: 134.96,
    status: 'processing',
    createdAt: new Date().toISOString()
  },
  {
    id: 'o4',
    customerId: 'c1',
    items: [
      { productId: 'p5', productName: 'Mechanical Keyboard RGB', quantity: 1, price: 89.99 }
    ],
    totalAmount: 89.99,
    status: 'pending',
    createdAt: new Date().toISOString()
  }
];

module.exports = orders;
