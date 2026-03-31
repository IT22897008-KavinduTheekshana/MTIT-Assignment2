// ============================================================================
// PRODUCT SERVICE – Update Product (PUT /products/:id)
// Handles updating an existing product by ID.
// ============================================================================

const express = require('express');
const products = require('../data');

const router = express.Router();

/**
 * @swagger
 * /products/{id}:
 *   put:
 *     summary: Update an existing product
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The product ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       200:
 *         description: Product updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Product not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put('/:id', (req, res) => {
  const index = products.findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Product not found' });

  const { name, description, price, category, stock } = req.body;
  products[index] = {
    ...products[index],
    name: name ?? products[index].name,
    description: description ?? products[index].description,
    price: price !== undefined ? Number(price) : products[index].price,
    category: category ?? products[index].category,
    stock: stock !== undefined ? Number(stock) : products[index].stock
  };

  res.json(products[index]);
});

module.exports = router;
