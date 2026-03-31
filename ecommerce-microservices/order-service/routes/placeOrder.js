// ============================================================================
// ORDER SERVICE – Place Order (POST /orders)
// Handles creating a new order and adding it to the in-memory store.
// ============================================================================

const express = require('express');
const { v4: uuidv4 } = require('uuid');
const orders = require('../data');

const router = express.Router();

/**
 * @swagger
 * /orders:
 *   post:
 *     summary: Create a new order
 *     tags: [Orders]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/OrderInput'
 *     responses:
 *       201:
 *         description: Order created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Order'
 *       400:
 *         description: Missing required fields
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/', (req, res) => {
  const { customerId, items, status } = req.body;

  if (!customerId || !items || !Array.isArray(items) || items.length === 0) {
    return res
      .status(400)
      .json({ error: 'Fields "customerId" and a non-empty "items" array are required' });
  }

  const totalAmount = items.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);

  const newOrder = {
    id: uuidv4(),
    customerId,
    items,
    totalAmount: Math.round(totalAmount * 100) / 100,
    status: status || 'pending',
    createdAt: new Date().toISOString()
  };

  orders.push(newOrder);
  res.status(201).json(newOrder);
});

module.exports = router;
