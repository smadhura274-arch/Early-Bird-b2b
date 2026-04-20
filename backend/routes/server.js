const express = require('express');
const cors = require('cors');
const path = require('path');

// Load environment variables from the backend folder root
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });

const connectDB = require('../config/db');
const seedProducts = require('../seed/products');
const authRoutes = require('./auth');
const productRoutes = require('./products');
const orderRoutes = require('./orders');
const consignmentRoutes = require('./consignment');

const frontendRoot = path.join(__dirname, '../../frontend');
const PORT = process.env.PORT || 5000;
let initializationPromise = null;

function createApp() {
    const app = express();

    app.use(cors());
    app.use(express.json());

    // Health check endpoint
    app.get('/api/health', (req, res) => {
        res.json({
            status: 'ok',
            service: 'early-bird-backend',
            timestamp: new Date().toISOString(),
            environment: process.env.NODE_ENV || 'development'
        });
    });

    // API Routes
    app.use('/api/auth', authRoutes);
    app.use('/api/products', productRoutes);
    app.use('/api/orders', orderRoutes);
    app.use('/api/consignment', consignmentRoutes);

    // Serve static assets
    app.use(express.static(frontendRoot));

    // SPA routes - handle clean URLs for frontend pages
    app.get(['/login', '/signup', '/register'], (req, res) => {
        res.sendFile(path.join(frontendRoot, 'index.html'));
    });

    const dashboardPaths = [
        '/dashboard', '/profile', '/orders', '/cart', '/payment',
        '/analytics', '/support', '/notifications', '/settings',
        '/consignment', '/consignment-management'
    ];

    app.get(dashboardPaths, (req, res) => {
        res.sendFile(path.join(frontendRoot, 'dashboard.html'));
    });

    return app;
}

const app = createApp();

async function initializeApp() {
    if (initializationPromise) {
        await initializationPromise;
        return app;
    }

    initializationPromise = (async () => {
        await connectDB();
        await seedProducts();
        return app;
    })();

    try {
        await initializationPromise;
        return app;
    } catch (err) {
        initializationPromise = null;
        throw err;
    }
}

async function startServer() {
    try {
        await initializeApp();

        app.listen(PORT, () => {
            console.log('Server started successfully');
            console.log(`Port: ${PORT}`);
            console.log(`API Health: http://localhost:${PORT}/api/health`);
            console.log(`API Products: http://localhost:${PORT}/api/products`);
        });
    } catch (err) {
        console.error('Server startup failed:', err.message);
        process.exit(1);
    }
}

if (require.main === module) {
    startServer();
}

module.exports = {
    app,
    createApp,
    initializeApp,
    startServer
};
