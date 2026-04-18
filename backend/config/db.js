const mongoose = require('mongoose');

const { STATES } = mongoose.Connection;

let connectionPromise = null;

// Set global mongoose configurations once.
mongoose.set('strictQuery', true);

// Register connection event listeners once at the module level
// to prevent memory leaks and duplicate logging.
mongoose.connection.on('error', err => {
    console.error('MongoDB runtime error:', err);
});

mongoose.connection.on('disconnected', () => {
    console.warn('MongoDB disconnected');
});

/**
 * Database connection manager.
 * Reuses the active connection and deduplicates concurrent connect attempts.
 */
async function connectDB() {
    if (mongoose.connection.readyState === STATES.connected) {
        return mongoose.connection;
    }

    if (connectionPromise) {
        console.log('MongoDB connection in progress, awaiting result...');
        await connectionPromise;
        return mongoose.connection;
    }

    const mongoUri = process.env.MONGODB_URI?.trim();

    if (!mongoUri) {
        throw new Error('MONGODB_URI is not set. Check backend/.env and server startup config.');
    }

    try {
        connectionPromise = mongoose.connect(mongoUri, {
            serverSelectionTimeoutMS: 5000
        });

        await connectionPromise;
        console.log('MongoDB connected');
        return mongoose.connection;
    } catch (err) {
        throw new Error(`MongoDB connection failed: ${err.message}`);
    } finally {
        connectionPromise = null;
    }
}

module.exports = connectDB;
