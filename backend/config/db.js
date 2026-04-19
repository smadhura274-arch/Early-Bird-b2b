const mongoose = require('mongoose');

const { STATES } = mongoose.Connection;

let connectionPromise = null;

function isAtlasSrvDnsError(mongoUri, error) {
    const isAtlasSrvUri = typeof mongoUri === 'string' && mongoUri.startsWith('mongodb+srv://');
    if (!isAtlasSrvUri) {
        return false;
    }

    const message = error?.message || '';
    const code = error?.code || '';

    return (
        message.includes('querySrv') ||
        message.includes('ENOTFOUND') ||
        message.includes('ECONNREFUSED') ||
        code === 'ENOTFOUND' ||
        code === 'ECONNREFUSED'
    );
}

function getAtlasHelpMessage(mongoUri, error) {
    if (!isAtlasSrvDnsError(mongoUri, error)) {
        return null;
    }

    return [
        'Atlas SRV lookup failed.',
        'Check that your current network or DNS allows MongoDB Atlas SRV lookups.',
        'Confirm your Atlas cluster is running and your IP is allowed in Network Access.',
        'If your network blocks SRV DNS records, add MONGODB_URI_FALLBACK with the Atlas standard connection string and the backend will retry automatically.'
    ].join(' ');
}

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
    const fallbackMongoUri = process.env.MONGODB_URI_FALLBACK?.trim();

    if (!mongoUri) {
        throw new Error('MONGODB_URI is not set. Check backend/.env and server startup config.');
    }

    try {
        connectionPromise = mongoose.connect(mongoUri, {
            serverSelectionTimeoutMS: 30000
        });

        await connectionPromise;
        console.log('MongoDB connected');
        return mongoose.connection;
    } catch (err) {
        if (fallbackMongoUri && isAtlasSrvDnsError(mongoUri, err)) {
            console.warn('Primary MongoDB SRV connection failed, retrying with MONGODB_URI_FALLBACK...');
            try {
                connectionPromise = mongoose.connect(fallbackMongoUri, {
                    serverSelectionTimeoutMS: 30000
                });

                await connectionPromise;
                console.log('MongoDB connected using fallback URI');
                return mongoose.connection;
            } catch (fallbackErr) {
                throw new Error(`MongoDB fallback connection failed: ${fallbackErr.message}`);
            }
        }

        const atlasHelpMessage = getAtlasHelpMessage(mongoUri, err);
        const combinedMessage = atlasHelpMessage
            ? `MongoDB connection failed: ${err.message}. ${atlasHelpMessage}`
            : `MongoDB connection failed: ${err.message}`;

        throw new Error(combinedMessage);
    } finally {
        connectionPromise = null;
    }
}

module.exports = connectDB;
