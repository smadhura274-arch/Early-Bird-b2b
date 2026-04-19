const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET /api/products
router.get('/', async (req, res) => {
    try {
        const products = await Product.find({}).sort({ name: 1 });
        res.json(products);
    } catch (err) {
        res.status(500).json({
            error: 'Failed to fetch products',
            message: err.message
        });
    }
});

module.exports = router;
