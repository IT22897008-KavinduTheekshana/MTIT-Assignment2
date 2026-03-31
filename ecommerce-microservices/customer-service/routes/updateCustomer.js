// ============================================================================
// CUSTOMER SERVICE – Update Customer (PUT /customers/:id)
// Handles updating an existing customer's details by ID.
// ============================================================================

const express = require('express');
const customers = require('../data');

const router = express.Router();

/**
 * @swagger
 * /customers/{id}:
 *   put:
 *     summary: Update an existing customer
 *     tags: [Customers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The customer ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CustomerInput'
 *     responses:
 *       200:
 *         description: Customer updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Customer'
 *       404:
 *         description: Customer not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put('/:id', (req, res) => {
  const index = customers.findIndex((c) => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Customer not found' });

  const { firstName, lastName, email, phone, address } = req.body;
  customers[index] = {
    ...customers[index],
    firstName: firstName ?? customers[index].firstName,
    lastName: lastName ?? customers[index].lastName,
    email: email ?? customers[index].email,
    phone: phone ?? customers[index].phone,
    address: address ?? customers[index].address
  };

  res.json(customers[index]);
});

module.exports = router;
