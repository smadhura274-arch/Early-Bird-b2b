const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const { startServer } = require('./routes/server');

startServer();
