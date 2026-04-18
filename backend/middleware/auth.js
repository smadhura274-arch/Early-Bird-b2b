const jwt = require('jsonwebtoken');
const Order = require('../models/Order');
const User = require('../models/User');

function sendAuthError(res, status, error, message, code) {
    return res.status(status).json({
        error,
        message,
        code,
        redirectTo: '/login',
        clearSession: status === 403
    });
}

async function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

    if (!token) {
        return sendAuthError(
            res,
            401,
            'Access token required',
            'Please log in to access this resource.',
            'AUTH_REQUIRED'
        );
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'earlybird_secret_key');
        const user = await User.findById(decoded.id)
            .select('email role businessName fullName sessionVersion')
            .lean();

        if (!user) {
            return sendAuthError(
                res,
                403,
                'Invalid or expired token',
                'Your account session is no longer valid. Please log in again.',
                'AUTH_INVALID'
            );
        }

        const tokenSessionVersion = Number(decoded.sessionVersion || 0);
        const currentSessionVersion = Number(user.sessionVersion || 0);

        if (tokenSessionVersion !== currentSessionVersion) {
            return sendAuthError(
                res,
                403,
                'Session revoked',
                'This session has been logged out. Please sign in again.',
                'AUTH_REVOKED'
            );
        }

        req.user = {
            id: String(user._id || decoded.id),
            email: user.email,
            role: user.role,
            businessName: user.businessName || '',
            fullName: user.fullName || '',
            sessionVersion: currentSessionVersion
        };

        next();
    } catch (error) {
        return sendAuthError(
            res,
            403,
            'Invalid or expired token',
            'Your session has expired. Please log in again.',
            'AUTH_INVALID'
        );
    }
}

async function checkFirstOrder(req, res, next) {
    try {
        const orderCount = await Order.countDocuments({ business: req.user.id });
        req.isFirstOrder = orderCount === 0;
        next();
    } catch (error) {
        next(error);
    }
}

module.exports = {
    authenticateToken,
    checkFirstOrder
};
