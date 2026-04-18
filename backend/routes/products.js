const express = require('express');
const Product = require('../models/Product');

const router = express.Router();

function formatProduct(product) {
    return {
        id: product._id.toString(),
        product_name: product.name,
        category: product.category,
        description: product.description,
        market_price: product.marketPrice,
        wholesale_price: product.wholesalePrice,
        early_bird_price: product.earlyBirdPrice,
        inventory_count: product.inventoryCount,
        image_url: product.imageUrl,
        is_new: product.isNewArrival,
        is_active: product.isActive
    };
}

router.get('/categories/stats', async (req, res) => {
    try {
        const categories = await Product.aggregate([
            { $match: { isActive: true } },
            {
                $group: {
                    _id: '$category',
                    product_count: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        res.json(
            categories.map((entry) => ({
                category: entry._id,
                product_count: entry.product_count
            }))
        );
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch categories' });
    }
});

router.get('/', async (req, res) => {
    try {
        const filter = { isActive: true };

        if (req.query.category && req.query.category !== 'all') {
            filter.category = String(req.query.category).toLowerCase();
        }

        const products = await Product.find(filter)
            .select(
                'name category description marketPrice wholesalePrice earlyBirdPrice inventoryCount imageUrl isNewArrival isActive'
            )
            .sort({ category: 1, name: 1 })
            .lean();
        res.json(products.map(formatProduct));
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch products' });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findOne({ _id: req.params.id, isActive: true })
            .select(
                'name category description marketPrice wholesalePrice earlyBirdPrice inventoryCount imageUrl isNewArrival isActive'
            )
            .lean();

        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }

        return res.json(formatProduct(product));
    } catch (error) {
        return res.status(404).json({ error: 'Product not found' });
    }
});

module.exports = router;
