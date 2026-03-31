// ============================================================================
// CART SERVICE – Get Cart Items (GET /cart, GET /cart/:id)
// Handles retrieving all carts or a single cart by ID.
// ============================================================================

const express = require('express');
const { carts } = require('../data');

const router = express.Router();

/**
 * @swagger
 * /cart:
 *   get:
 *     summary: Retrieve all carts
 *     tags: [Cart]
 *     responses:
 *       200:
 *         description: A list of shopping carts
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Cart'
 */
router.get('/', (_req, res) => {
  res.json(carts);
});

/**
 * @swagger
 * /cart/{id}:
 *   get:
 *     summary: Retrieve a single cart by ID
 *     tags: [Cart]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The cart ID
 *     responses:
 *       200:
 *         description: Cart found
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
router.get('/:id', (req, res) => {
  const cart = carts.find((c) => c.id === req.params.id);
  if (!cart) return res.status(404).json({ error: 'Cart not found' });
  res.json(cart);
});

module.exports = router;
