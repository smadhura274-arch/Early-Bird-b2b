const path = require('path');

// Only load dotenv in non-production environments
if (process.env.NODE_ENV !== 'production') {
    require('dotenv').config({ path: path.resolve(process.cwd(), 'backend', '.env') });
}

const { app, initializeApp } = require('../backend/routes/server');

module.exports = async (req, res) => {
    try {
        // Ensure the database connection is established before handling the request
        await initializeApp();

        // Express apps are function handlers (req, res) => void
        // We call it directly and let Express finish the response
        app(req, res);

        return;
    } catch (error) {
        console.error('Vercel API bootstrap failed:', error);
        return res.status(500).json({
            error: 'Server initialization failed',
            details: error.message
        });
    }
};
