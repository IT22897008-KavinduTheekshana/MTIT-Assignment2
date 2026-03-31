// ============================================================================
// CART SERVICE – In-Memory Data Store
// Contains the cart array and sample data.
// Also exports a helper to calculate totals.
// ============================================================================

const carts = [
  {
    id: 'cart1',
    customerId: 'c1',
    items: [
      { productId: 'p2', productName: 'Organic Green Tea (100 bags)', quantity: 2, price: 14.99 },
      { productId: 'p5', productName: 'Mechanical Keyboard RGB', quantity: 1, price: 89.99 }
    ],
    totalAmount: 119.97,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'cart2',
    customerId: 'c3',
    items: [
      { productId: 'p1', productName: 'Wireless Bluetooth Headphones', quantity: 1, price: 79.99 }
    ],
    totalAmount: 79.99,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'cart3',
    customerId: 'c5',
    items: [
      { productId: 'p3', productName: 'Running Shoes – UltraBoost', quantity: 1, price: 129.99 },
      { productId: 'p4', productName: 'Stainless Steel Water Bottle', quantity: 3, price: 24.99 }
    ],
    totalAmount: 204.96,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

// Helper function to calculate total from items
function calculateTotal(items) {
  return Math.round(items.reduce((sum, i) => sum + (i.price || 0) * (i.quantity || 1), 0) * 100) / 100;
}

module.exports = { carts, calculateTotal };
