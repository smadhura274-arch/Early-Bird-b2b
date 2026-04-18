const Product = require('../models/Product');
const { DEFAULT_PRODUCTS } = require('../config/constants');

async function seedProducts() {
    let insertedCount = 0;

    await Product.collection.updateMany(
        { isNew: { $exists: true }, isNewArrival: { $exists: false } },
        { $rename: { isNew: 'isNewArrival' } }
    );

    for (const product of DEFAULT_PRODUCTS) {
        const exists = await Product.findOne({ name: product.name });

        if (!exists) {
            await Product.create(product);
            insertedCount += 1;
        }
    }

    if (insertedCount > 0) {
        console.log(`Seeded ${insertedCount} default products`);
    }
}

module.exports = seedProducts;
