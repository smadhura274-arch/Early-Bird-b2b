const express = require('express');

const Order = require('../models/Order');
const Product = require('../models/Product');
const { authenticateToken, checkFirstOrder } = require('../middleware/auth');

const router = express.Router();

function formatOrder(order, firstOrderId) {
    return {
        id: order._id.toString(),
        order_date: order.orderDate,
        final_amount: order.finalAmount,
        total_amount: order.totalAmount,
        discount_applied: order.discountApplied,
        status: order.status,
        item_count: order.items.length,
        first_order_id: firstOrderId,
        is_first_order: order.isFirstOrder
    };
}

router.post('/create', authenticateToken, checkFirstOrder, async (req, res) => {
    const { items, delivery_address, tax_amount, shipping_fee } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: 'Order must contain at least one item' });
    }

    try {
        const normalizedItems = [];
        let totalAmount = 0;
        let discountApplied = 0;

        for (const item of items) {
            const product = await Product.findOne({ _id: item.product_id, isActive: true });

            if (!product) {
                return res
                    .status(404)
                    .json({ error: `Product ${item.product_id} not found` });
            }

            const quantity = Number(item.quantity);
            if (!Number.isInteger(quantity) || quantity <= 0) {
                return res.status(400).json({ error: 'Quantity must be a positive integer' });
            }

            const wholesaleTotal = product.wholesalePrice * quantity;
            const pricePerUnit = req.isFirstOrder ? product.earlyBirdPrice : product.wholesalePrice;
            const itemTotal = pricePerUnit * quantity;

            totalAmount += itemTotal;
            discountApplied += req.isFirstOrder ? wholesaleTotal - itemTotal : 0;

            normalizedItems.push({
                product: product._id,
                productName: product.name,
                category: product.category,
                imageUrl: product.imageUrl,
                quantity,
                pricePerUnit,
                totalPrice: itemTotal
            });
        }

        const taxAmount = Math.max(0, Number(tax_amount) || 0);
        const shippingFee = Math.max(0, Number(shipping_fee) || 0);
        const finalAmount = totalAmount + taxAmount + shippingFee;

        const order = await Order.create({
            business: req.user.id,
            items: normalizedItems,
            totalAmount,
            discountApplied,
            finalAmount,
            deliveryAddress: delivery_address || 'Business Address',
            isFirstOrder: req.isFirstOrder
        });

        return res.status(201).json({
            message: req.isFirstOrder
                ? 'First order placed with 50% discount!'
                : 'Order placed successfully',
            order_id: order._id.toString(),
            is_first_order: req.isFirstOrder,
            discount_applied: discountApplied,
            final_amount: finalAmount
        });
    } catch (error) {
        return res.status(500).json({ error: 'Failed to create order' });
    }
});

router.get('/my-orders', authenticateToken, async (req, res) => {
    try {
        const orders = await Order.find({ business: req.user.id })
            .select('orderDate finalAmount totalAmount discountApplied status items isFirstOrder')
            .sort({ orderDate: -1 })
            .lean();
        const firstOrder = await Order.findOne({ business: req.user.id, isFirstOrder: true })
            .select('_id')
            .lean();
        const firstOrderId = firstOrder ? firstOrder._id.toString() : null;

        res.json(orders.map((order) => formatOrder(order, firstOrderId)));
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch orders' });
    }
});

router.get('/:id', authenticateToken, async (req, res) => {
    try {
        const order = await Order.findOne({
            _id: req.params.id,
            business: req.user.id
        }).populate('business', 'businessName fullName email');

        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }

        return res.json({
            order: {
                id: order._id.toString(),
                order_date: order.orderDate,
                final_amount: order.finalAmount,
                total_amount: order.totalAmount,
                discount_applied: order.discountApplied,
                delivery_address: order.deliveryAddress,
                status: order.status,
                is_first_order: order.isFirstOrder
            },
            items: order.items.map((item) => ({
                product_id: item.product.toString(),
                product_name: item.productName,
                category: item.category,
                image_url: item.imageUrl,
                quantity: item.quantity,
                price_per_unit: item.pricePerUnit,
                total_price: item.totalPrice
            }))
        });
    } catch (error) {
        return res.status(404).json({ error: 'Order not found' });
    }
});

// New endpoint for admin to mark order as delivered
router.put('/:id/mark-delivered', authenticateToken, async (req, res) => {
    try {
        // Authorization: Only allow users with 'admin' role to mark orders as delivered.
        // This assumes your `authenticateToken` middleware populates `req.user.role`.
        if (req.user.role !== 'admin') {
            return res.status(403).json({ error: 'Access denied. Only administrators can mark orders as delivered.' });
        }

        const orderId = req.params.id;
        const order = await Order.findById(orderId);

        if (!order) {
            return res.status(404).json({ error: 'Order not found.' });
        }

        if (order.status === 'delivered') {
            return res.status(400).json({ error: 'Order is already delivered.' });
        }

        order.status = 'delivered';
        await order.save();

        return res.json({ message: `Order ${orderId} marked as delivered successfully.`, order_id: orderId });
    } catch (error) {
        console.error('Error marking order as delivered:', error);
        return res.status(500).json({ error: 'Failed to mark order as delivered.' });
    }
});
module.exports = router;
