const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema(
    {
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product',
            required: true
        },
        productName: {
            type: String,
            required: true
        },
        category: {
            type: String,
            required: true
        },
        imageUrl: {
            type: String,
            default: ''
        },
        quantity: {
            type: Number,
            required: true,
            min: 1
        },
        pricePerUnit: {
            type: Number,
            required: true
        },
        totalPrice: {
            type: Number,
            required: true
        }
    },
    { _id: false }
);

const orderSchema = new mongoose.Schema(
    {
        business: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        items: {
            type: [orderItemSchema],
            default: []
        },
        totalAmount: {
            type: Number,
            required: true
        },
        discountApplied: {
            type: Number,
            default: 0
        },
        finalAmount: {
            type: Number,
            required: true
        },
        deliveryAddress: {
            type: String,
            required: true
        },
        isFirstOrder: {
            type: Boolean,
            default: false
        },
        status: {
            type: String,
            enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
            default: 'pending'
        },
        orderDate: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

orderSchema.index({ business: 1, orderDate: -1 });
orderSchema.index({ business: 1, isFirstOrder: 1 });

module.exports = mongoose.model('Order', orderSchema);
