// ============================================================================
// CART SERVICE – Remove Cart (DELETE /cart/:id)
// Handles deleting a cart by ID from the in-memory store.
// ============================================================================

const express = require('express');
const { carts } = require('../data');

const router = express.Router();

/**
 * @swagger
 * /cart/{id}:
 *   delete:
 *     summary: Delete a cart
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
 *         description: Cart deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Cart deleted successfully
 *       404:
 *         description: Cart not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.delete('/:id', (req, res) => {
  const index = carts.findIndex((c) => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Cart not found' });

  carts.splice(index, 1);
  res.json({ message: 'Cart deleted successfully' });
});

module.exports = router;
