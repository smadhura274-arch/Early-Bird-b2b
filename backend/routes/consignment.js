const express = require('express');
const mongoose = require('mongoose');

const Order = require('../models/Order');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.get('/check-first-order', authenticateToken, async (req, res) => {
    try {
        const orderCount = await Order.countDocuments({ business: req.user.id });
        const isFirstOrder = orderCount === 0;

        res.json({
            is_first_order: isFirstOrder,
            message: isFirstOrder
                ? 'You are eligible for 50% off on your first order!'
                : 'First order discount already used'
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to check first order status' });
    }
});

router.get('/summary', authenticateToken, async (req, res) => {
    try {
        const businessId = new mongoose.Types.ObjectId(req.user.id);
        const [summary] = await Order.aggregate([
            { $match: { business: businessId } },
            {
                $group: {
                    _id: null,
                    total_orders: { $sum: 1 },
                    total_spent: { $sum: '$finalAmount' },
                    pending_orders: {
                        $sum: {
                            $cond: [{ $in: ['$status', ['pending', 'processing']] }, 1, 0]
                        }
                    },
                    first_discount_orders: {
                        $sum: { $cond: ['$isFirstOrder', 1, 0] }
                    }
                }
            }
        ]);

        res.json({
            total_orders: summary?.total_orders || 0,
            total_spent: summary?.total_spent || 0,
            pending_orders: summary?.pending_orders || 0,
            has_used_first_discount: (summary?.first_discount_orders || 0) > 0
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch summary' });
    }
});

module.exports = router;
