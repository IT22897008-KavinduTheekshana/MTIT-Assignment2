// ============================================================================
// CUSTOMER SERVICE – Remove Customer (DELETE /customers/:id)
// Handles deleting a customer by ID from the in-memory store.
// ============================================================================

const express = require('express');
const customers = require('../data');

const router = express.Router();

/**
 * @swagger
 * /customers/{id}:
 *   delete:
 *     summary: Delete a customer
 *     tags: [Customers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The customer ID
 *     responses:
 *       200:
 *         description: Customer deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Customer deleted successfully
 *       404:
 *         description: Customer not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.delete('/:id', (req, res) => {
  const index = customers.findIndex((c) => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Customer not found' });

  customers.splice(index, 1);
  res.json({ message: 'Customer deleted successfully' });
});

module.exports = router;
