import { faker } from '@faker-js/faker';
import Product from '../models/Product.js';
import sequelize from '../config/config.js';

const generateProducts = async () => {
  const total = 100_000;
  const batchSize = 1_000;

  for (let offset = 0; offset < total; offset += batchSize) {
    const products = [];

    for (let i = 0; i < batchSize; i++) {
      const imageId = faker.number.int({ min: 1, max: 100 });

      products.push({
        name: faker.commerce.productName(),
        price: faker.commerce.price({ min: 10, max: 5000 }),
        image_url: `https://picsum.photos/seed/product-${imageId}/400/400`,
      });
    }

    await Product.bulkCreate(products);

    console.log(`${offset + batchSize} / ${total} products inserted`);
  }
};

try {
  await sequelize.authenticate();
  await generateProducts();
} catch (error) {
  console.error('Seeding failed:', error);
  process.exitCode = 1;
} finally {
  await sequelize.close();
}