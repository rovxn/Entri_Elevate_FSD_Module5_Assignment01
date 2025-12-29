const express = require('express');
const router = express.Router();
const Customer = require('../models/Customer');
const auth = require('../middleware/auth');

// Create Customer
router.post('/', auth, async (req, res) => {
    try {
        const newCustomer = new Customer({ ...req.body, owner: req.user.id });
        const savedCustomer = await newCustomer.save();
        res.status(201).json(savedCustomer);
    } catch (err) { res.status(500).json(err); }
});

// Get All Customers for logged-in user
router.get('/', auth, async (req, res) => {
    const customers = await Customer.find({ owner: req.user.id });
    res.json(customers);
});

// Delete Customer
router.delete('/:id', auth, async (req, res) => {
    await Customer.findByIdAndDelete(req.params.id);
    res.json({ message: "Customer deleted" });
});

module.exports = router;