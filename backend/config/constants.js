const DEFAULT_PRODUCTS = [
    {
        name: 'Spicy Potato Chips',
        category: 'snacks',
        description: 'Crispy masala chips ideal for kirana stores and mini marts.',
        marketPrice: 100,
        wholesalePrice: 60,
        earlyBirdPrice: 30,
        inventoryCount: 300,
        imageUrl: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Premium Notebook',
        category: 'stationery',
        description: 'A5 hard-cover notebook with premium ruled pages.',
        marketPrice: 200,
        wholesalePrice: 120,
        earlyBirdPrice: 60,
        inventoryCount: 180,
        imageUrl: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Lipstick Set',
        category: 'cosmetics',
        description: 'Five-shade lipstick combo with long-lasting finish.',
        marketPrice: 300,
        wholesalePrice: 180,
        earlyBirdPrice: 90,
        inventoryCount: 140,
        imageUrl: 'https://images.unsplash.com/photo-1586495764447-aa173bdb1f24?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Cotton T-Shirt',
        category: 'clothing',
        description: 'Soft cotton round-neck t-shirt for everyday wear.',
        marketPrice: 500,
        wholesalePrice: 300,
        earlyBirdPrice: 150,
        inventoryCount: 220,
        imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Classic Wrist Watch',
        category: 'accessories',
        description: 'Affordable fashion watch for counter display sales.',
        marketPrice: 800,
        wholesalePrice: 480,
        earlyBirdPrice: 240,
        inventoryCount: 90,
        imageUrl: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Organic Dry Fruit Mix',
        category: 'organic',
        description: 'Premium dry fruit blend packed for healthy snacking.',
        marketPrice: 600,
        wholesalePrice: 360,
        earlyBirdPrice: 180,
        inventoryCount: 110,
        imageUrl: 'https://images.unsplash.com/photo-1608797178974-15b35a64ede9?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Handmade Soy Candle',
        category: 'handmade',
        description: 'Decorative handmade candle for gifting and home shelves.',
        marketPrice: 350,
        wholesalePrice: 210,
        earlyBirdPrice: 105,
        inventoryCount: 75,
        imageUrl: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=800'
    },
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
        imageUrl: 'https://images.unsplash.com/photo-1602143399827-bd95968c471c?auto=format&fit=crop&q=80&w=800',
        isNewArrival: true
    },
    {
        name: 'Instant Masala Oats',
        category: 'snacks',
        description: 'Quick-cook masala oats multipack for breakfast aisles and convenience stores.',
        marketPrice: 220,
        wholesalePrice: 132,
        earlyBirdPrice: 66,
        inventoryCount: 260,
        imageUrl: 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&q=80&w=800',
        isNewArrival: true
    },
    {
        name: 'Portable Bluetooth Speaker',
        category: 'electronics',
        description: 'Compact wireless speaker with strong bass and all-day battery backup.',
        marketPrice: 1800,
        wholesalePrice: 1080,
        earlyBirdPrice: 540,
        inventoryCount: 70,
        imageUrl: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&q=80&w=800',
        isNewArrival: true
    },
    {
        name: 'Aloe Vera Gel',
        category: 'personal care',
        description: 'Cooling aloe vera gel for skin hydration and post-sun care.',
        marketPrice: 180,
        wholesalePrice: 108,
        earlyBirdPrice: 54,
        inventoryCount: 210,
        imageUrl: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&q=80&w=800',
        isNewArrival: true
    },
    {
        name: 'Kids Story Book Set',
        category: 'toys',
        description: 'Illustrated early learning story books in a colorful multi-book pack.',
        marketPrice: 499,
        wholesalePrice: 299,
        earlyBirdPrice: 149,
        inventoryCount: 95,
        imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=800',
        isNewArrival: true
    },
    {
        name: 'Smart Fitness Watch',
        category: 'electronics',
        description: 'Water-resistant fitness watch with step tracking, heart rate monitor, and notifications.',
        marketPrice: 2999,
        wholesalePrice: 1800,
        earlyBirdPrice: 900,
        inventoryCount: 110,
        imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800',
        isNewArrival: true
    },
    {
        name: 'Lavender Essential Oil',
        category: 'organic',
        description: 'Pure lavender essential oil for aromatherapy, relaxation, and wellness shelves.',
        marketPrice: 450,
        wholesalePrice: 270,
        earlyBirdPrice: 135,
        inventoryCount: 150,
        imageUrl: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=800',
        isNewArrival: true
    },
    {
        name: 'Leather Messenger Bag',
        category: 'accessories',
        description: 'Classic messenger bag with spacious compartments for office and travel use.',
        marketPrice: 2400,
        wholesalePrice: 1440,
        earlyBirdPrice: 720,
        inventoryCount: 40,
        imageUrl: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800',
        isNewArrival: true
    }
];

module.exports = {
    DEFAULT_PRODUCTS
};
