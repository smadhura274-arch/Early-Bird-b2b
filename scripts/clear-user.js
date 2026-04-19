/**
 * Utility script to clear a specific user from the database.
 * Run this from the project root using: node scripts/clear-user.js
 */
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../backend/.env') });
const User = require('../backend/models/User');

async function deleteUser(email) {
    try {
        const uri = process.env.MONGODB_URI || process.env.MONGODB_URI_FALLBACK;
        if (!uri) {
            console.error('Error: MONGODB_URI is not defined. Check your backend/.env file.');
            process.exit(1);
        }

        await mongoose.connect(uri);
        const result = await User.deleteOne({ email: email.toLowerCase().trim() });

        if (result.deletedCount > 0) {
            console.log(`SUCCESS: User "${email}" and their credentials have been cleared from the database.`);
        } else {
            console.log(`INFO: User "${email}" was not found in the database.`);
        }
    } catch (error) {
        console.error('FAILURE: Error during user deletion:', error.message);
    } finally {
        await mongoose.disconnect();
    }
}

deleteUser('smadhura274@gmail.com');
