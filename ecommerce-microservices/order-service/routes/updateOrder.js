// ============================================================================
// ORDER SERVICE – Update Order (PUT /orders/:id)
// Handles updating an existing order (items, status, etc.) by ID.
// ============================================================================

const express = require('express');
const orders = require('../data');

const router = express.Router();

/**
 * @swagger
 * /orders/{id}:
 *   put:
 *     summary: Update an existing order
 *     tags: [Orders]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The order ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/OrderInput'
 *     responses:
 *       200:
 *         description: Order updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Order'
 *       404:
 *         description: Order not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put('/:id', (req, res) => {
  const index = orders.findIndex((o) => o.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Order not found' });

  const { customerId, items, status } = req.body;

  if (items && Array.isArray(items)) {
    const totalAmount = items.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);
    orders[index].items = items;
    orders[index].totalAmount = Math.round(totalAmount * 100) / 100;
  }

  orders[index] = {
    ...orders[index],
    customerId: customerId ?? orders[index].customerId,
    status: status ?? orders[index].status
  };

  res.json(orders[index]);
});

module.exports = router;
