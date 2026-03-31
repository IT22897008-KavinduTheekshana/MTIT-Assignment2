// ============================================================================
// CART SERVICE – Update Cart Items (PUT /cart/:id)
// Handles updating items in an existing cart.
// ============================================================================

const express = require('express');
const { carts, calculateTotal } = require('../data');

const router = express.Router();

/**
 * @swagger
 * /cart/{id}:
 *   put:
 *     summary: Update an existing cart (replace items)
 *     tags: [Cart]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The cart ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CartInput'
 *     responses:
 *       200:
 *         description: Cart updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Cart'
 *       404:
 *         description: Cart not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put('/:id', (req, res) => {
  const index = carts.findIndex((c) => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Cart not found' });

  const { customerId, items } = req.body;

  if (items && Array.isArray(items)) {
    carts[index].items = items;
    carts[index].totalAmount = calculateTotal(items);
  }

  carts[index] = {
    ...carts[index],
    customerId: customerId ?? carts[index].customerId,
    updatedAt: new Date().toISOString()
  };

  res.json(carts[index]);
});

module.exports = router;
