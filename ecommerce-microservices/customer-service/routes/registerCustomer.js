// ============================================================================
// CUSTOMER SERVICE – Register Customer (POST /customers)
// Handles creating a new customer and adding it to the in-memory store.
// ============================================================================

const express = require('express');
const { v4: uuidv4 } = require('uuid');
const customers = require('../data');

const router = express.Router();

/**
 * @swagger
 * /customers:
 *   post:
 *     summary: Create a new customer
 *     tags: [Customers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CustomerInput'
 *     responses:
 *       201:
 *         description: Customer created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Customer'
 *       400:
 *         description: Missing required fields
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/', (req, res) => {
  const { firstName, lastName, email, phone, address } = req.body;

  if (!firstName || !lastName || !email) {
    return res.status(400).json({ error: 'Fields "firstName", "lastName", and "email" are required' });
  }

  // Check for duplicate email
  if (customers.find((c) => c.email === email)) {
    return res.status(400).json({ error: 'A customer with this email already exists' });
  }

  const newCustomer = {
    id: uuidv4(),
    firstName,
    lastName,
    email,
    phone: phone || '',
    address: address || '',
    createdAt: new Date().toISOString()
  };

  customers.push(newCustomer);
  res.status(201).json(newCustomer);
});

module.exports = router;
