const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: true,
            trim: true
        },
        businessName: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        phone: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },
        passwordHash: {
            type: String,
            required: true
        },
        businessType: {
            type: String,
            default: 'other'
        },
        yearsInBusiness: {
            type: String,
            required: true,
            enum: ['new', '1-3', '3-5', '5+'],
            default: 'new'
        },
        gstNumber: {
            type: String,
            default: ''
        },
        panNumber: {
            type: String,
            default: ''
        },
        udyamRegistration: {
            type: String,
            default: ''
        },
        businessAddress: {
            type: String,
            default: ''
        },
        city: {
            type: String,
            default: ''
        },
        state: {
            type: String,
            default: ''
        },
        pincode: {
            type: String,
            default: ''
        },
        role: {
            type: String,
            default: 'business'
        },
        sessionVersion: {
            type: Number,
            default: 0
        },
        isVerified: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('User', userSchema);
