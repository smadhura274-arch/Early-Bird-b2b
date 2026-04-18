const express = require('express');

const User = require('../models/User');
const { authenticateToken } = require('../middleware/auth');
const { registerUser, loginUser, formatUser } = require('../services/auth-service');

const router = express.Router();

router.post('/send-otp', (req, res) => {
    const phone = String(req.body.phone || '').replace(/\s+/g, '');

    if (!phone) {
        return res.status(400).json({ error: 'Phone number is required' });
    }

    return res.json({
        message: 'OTP sent successfully',
        otp: '123456'
    });
});

router.post('/register', async (req, res) => {
    try {
        const result = await registerUser(req.body);
        return res.status(result.status).json(result.body);
    } catch (error) {
        if (error && error.code === 11000) {
            const duplicateField = Object.keys(error.keyPattern || {})[0] || 'email';
            return res.status(409).json({
                error: `${duplicateField === 'phone' ? 'Phone number' : 'Email'} already registered`,
                code: 'USER_EXISTS',
                field: duplicateField
            });
        }

        return res.status(500).json({ error: 'Server error during registration' });
    }
});

router.post('/login', async (req, res) => {
    try {
        const result = await loginUser(req.body);
        return res.status(result.status).json(result.body);
    } catch (error) {
        return res.status(500).json({ error: 'Server error during login' });
    }
});

router.post('/logout', authenticateToken, async (req, res) => {
    try {
        await User.findByIdAndUpdate(req.user.id, {
            $inc: { sessionVersion: 1 }
        });

        return res.json({
            message: 'Logout successful',
            clearSession: true
        });
    } catch (error) {
        return res.status(500).json({ error: 'Failed to logout securely' });
    }
});

router.get('/me', authenticateToken, async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .select(
                'fullName businessName email phone businessType businessAddress city state pincode gstNumber panNumber role createdAt sessionVersion'
            )
            .lean();

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        return res.json({ user: formatUser(user) });
    } catch (error) {
        return res.status(500).json({ error: 'Failed to fetch current user' });
    }
});

module.exports = router;
