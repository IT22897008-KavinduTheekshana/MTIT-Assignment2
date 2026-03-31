// ============================================================================
// CART SERVICE – Add To Cart (POST /cart)
// Handles creating a new shopping cart for a customer.
// ============================================================================

const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { carts, calculateTotal } = require('../data');

const router = express.Router();

/**
 * @swagger
 * /cart:
 *   post:
 *     summary: Create a new cart
 *     tags: [Cart]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CartInput'
 *     responses:
 *       201:
 *         description: Cart created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Cart'
 *       400:
 *         description: Missing required fields
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/', (req, res) => {
  const { customerId, items } = req.body;

  if (!customerId || !items || !Array.isArray(items) || items.length === 0) {
    return res
      .status(400)
      .json({ error: 'Fields "customerId" and a non-empty "items" array are required' });
  }

  const now = new Date().toISOString();
  const newCart = {
    id: uuidv4(),
    customerId,
    items,
    totalAmount: calculateTotal(items),
    createdAt: now,
    updatedAt: now
  };

  carts.push(newCart);
  res.status(201).json(newCart);
});

module.exports = router;
