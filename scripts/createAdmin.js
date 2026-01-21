/**
 * Script to create an admin user
 * Usage: node scripts/createAdmin.js <email> <password> <name>
 * Example: node scripts/createAdmin.js admin@example.com password123 Admin User
 */

require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../Models/User');

const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://root:root@codding.zdmvvr8.mongodb.net/cardapp?appName=codding";

async function createAdmin() {
    try {
        // Get arguments
        const email = process.argv[2];
        const password = process.argv[3];
        const name = process.argv[4] || 'Admin User';

        if (!email || !password) {
            console.error('❌ Error: Email and password are required');
            console.log('Usage: node scripts/createAdmin.js <email> <password> [name]');
            console.log('Example: node scripts/createAdmin.js admin@example.com password123 "Admin User"');
            process.exit(1);
        }

        // Connect to MongoDB
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            if (existingUser.role === 'Admin') {
                console.log('⚠️  User already exists and is already an Admin');
            } else {
                // Update existing user to Admin
                existingUser.role = 'Admin';
                await existingUser.save();
                console.log('✅ Existing user updated to Admin role');
            }
            process.exit(0);
        }

        // Create admin user
        const admin = await User.create({
            name,
            email,
            password,
            role: 'Admin'
        });

        console.log('✅ Admin user created successfully!');
        console.log(`   Name: ${admin.name}`);
        console.log(`   Email: ${admin.email}`);
        console.log(`   Role: ${admin.role}`);
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Error creating admin:', error.message);
        process.exit(1);
    }
}

createAdmin();
