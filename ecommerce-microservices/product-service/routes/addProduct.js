// ============================================================================
// PRODUCT SERVICE – Add Product (POST /products)
// Handles creating a new product and adding it to the in-memory store.
// ============================================================================

const express = require('express');
const { v4: uuidv4 } = require('uuid');
const products = require('../data');

const router = express.Router();

/**
 * @swagger
 * /products:
 *   post:
 *     summary: Create a new product
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       201:
 *         description: Product created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Missing required fields
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/', (req, res) => {
  const { name, description, price, category, stock } = req.body;

  if (!name || price === undefined) {
    return res.status(400).json({ error: 'Fields "name" and "price" are required' });
  }

  const newProduct = {
    id: uuidv4(),
    name,
    description: description || '',
    price: Number(price),
    category: category || 'General',
    stock: stock !== undefined ? Number(stock) : 0,
    createdAt: new Date().toISOString()
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

module.exports = router;
