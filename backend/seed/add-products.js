const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Product = require('../models/Product');

const NEW_PRODUCTS = [
    {
        name: 'Bluetooth Earbuds',
        category: 'electronics',
        description: 'Wireless earbuds with noise cancellation and 6-hour battery life.',
        marketPrice: 1200,
        wholesalePrice: 720,
        earlyBirdPrice: 360,
        inventoryCount: 60,
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Mango Juice Pack (6x)',
        category: 'beverages',
        description: 'Natural mango juice tetra pack combo, great for retail shelves.',
        marketPrice: 180,
        wholesalePrice: 108,
        earlyBirdPrice: 54,
        inventoryCount: 250,
        imageUrl: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Decorative Photo Frame',
        category: 'home decor',
        description: 'Wooden A4 photo frame with a rustic finish for home and gifting.',
        marketPrice: 450,
        wholesalePrice: 270,
        earlyBirdPrice: 135,
        inventoryCount: 100,
        imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Building Blocks Set',
        category: 'toys',
        description: '100-piece colorful building blocks for kids aged 3 and above.',
        marketPrice: 350,
        wholesalePrice: 210,
        earlyBirdPrice: 105,
        inventoryCount: 130,
        imageUrl: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Yoga Mat',
        category: 'sports',
        description: 'Anti-slip 6mm thick yoga mat for daily fitness and meditation.',
        marketPrice: 700,
        wholesalePrice: 420,
        earlyBirdPrice: 210,
        inventoryCount: 80,
        imageUrl: 'https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Herbal Face Wash',
        category: 'personal care',
        description: 'Neem and tulsi-based face wash for daily skin cleansing.',
        marketPrice: 150,
        wholesalePrice: 90,
        earlyBirdPrice: 45,
        inventoryCount: 200,
        imageUrl: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Mixed Chocolates Box',
        category: 'snacks',
        description: 'Assorted chocolate gift box with 20 pieces, ideal for festive sales.',
        marketPrice: 400,
        wholesalePrice: 240,
        earlyBirdPrice: 120,
        inventoryCount: 160,
        imageUrl: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Ball Pen Set (10 pcs)',
        category: 'stationery',
        description: 'Pack of 10 smooth-writing blue ball pens for retail and bulk buyers.',
        marketPrice: 80,
        wholesalePrice: 48,
        earlyBirdPrice: 24,
        inventoryCount: 400,
        imageUrl: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Stainless Steel Water Bottle',
        category: 'accessories',
        description: 'Leak-proof stainless steel bottle designed for daily travel and office use.',
        marketPrice: 650,
        wholesalePrice: 390,
        earlyBirdPrice: 195,
        inventoryCount: 150,
        imageUrl: 'https://images.unsplash.com/photo-1602143399827-bd95968c471c?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Instant Masala Oats',
        category: 'snacks',
        description: 'Quick-cook masala oats multipack for breakfast aisles and convenience stores.',
        marketPrice: 220,
        wholesalePrice: 132,
        earlyBirdPrice: 66,
        inventoryCount: 260,
        imageUrl: 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Portable Bluetooth Speaker',
        category: 'electronics',
        description: 'Compact wireless speaker with strong bass and all-day battery backup.',
        marketPrice: 1800,
        wholesalePrice: 1080,
        earlyBirdPrice: 540,
        inventoryCount: 70,
        imageUrl: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Aloe Vera Gel',
        category: 'personal care',
        description: 'Cooling aloe vera gel for skin hydration and post-sun care.',
        marketPrice: 180,
        wholesalePrice: 108,
        earlyBirdPrice: 54,
        inventoryCount: 210,
        imageUrl: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Kids Story Book Set',
        category: 'toys',
        description: 'Illustrated early learning story books in a colorful multi-book pack.',
        marketPrice: 499,
        wholesalePrice: 299,
        earlyBirdPrice: 149,
        inventoryCount: 95,
        imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=800'
    }
];

async function addProducts() {
    try {
        // Use centralized connection logic
        await connectDB();
        console.log('Starting product seeding...');

        for (const product of NEW_PRODUCTS) {
            const exists = await Product.findOne({ name: product.name });
            if (!exists) {
                await Product.create(product);
                console.log(`✅ Added: ${product.name}`);
            } else {
                console.log(`⏭  Already exists: ${product.name}`);
            }
        }

        const count = await Product.countDocuments();
        console.log(`\nDone! Total products in DB: ${count}`);
    } catch (error) {
        console.error('❌ Error seeding products:', error.message);
        process.exit(1);
    } finally {
        await mongoose.disconnect();
        console.log('Disconnected from MongoDB');
        process.exit(0);
    }
}

addProducts();
