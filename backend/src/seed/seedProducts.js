require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../Models/Product');

const products = [
  {
    name: 'Classic White Tee',
    description: 'Soft cotton crew neck t-shirt, perfect for everyday wear.',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=400&fit=crop',
    category: 'Men',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 50
  },
  {
    name: 'Denim Jacket',
    description: 'Vintage wash denim jacket with button front.',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=400&fit=crop',
    category: 'Men',
    sizes: ['M', 'L', 'XL'],
    stock: 30
  },
  {
    name: 'Floral Summer Dress',
    description: 'Lightweight floral print dress with tie waist.',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?w=300&h=400&fit=crop',
    category: 'Women',
    sizes: ['XS', 'S', 'M', 'L'],
    stock: 40
  },
  {
    name: 'Cargo Joggers',
    description: 'Comfortable cargo-style joggers with multiple pockets.',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300&h=400&fit=crop',
    category: 'Men',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    stock: 60
  },
  {
    name: 'Oversized Hoodie',
    description: 'Cozy oversized hoodie with front pocket.',
    price: 64.99,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&h=400&fit=crop',
    category: 'Unisex',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 45
  },
  {
    name: 'Pleated Midi Skirt',
    description: 'Elegant pleated midi skirt in solid color.',
    price: 45.99,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&h=400&fit=crop',
    category: 'Women',
    sizes: ['XS', 'S', 'M'],
    stock: 35
  },
  {
    name: 'Kids Dinosaur Tee',
    description: 'Fun dinosaur graphic t-shirt for kids.',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=300&h=400&fit=crop',
    category: 'Kids',
    sizes: ['S', 'M', 'L'],
    stock: 70
  },
  {
    name: 'Leather Biker Jacket',
    description: 'Genuine leather biker-style jacket.',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=400&fit=crop',
    category: 'Women',
    sizes: ['S', 'M', 'L'],
    stock: 20
  },
  {
    name: 'Chino Pants',
    description: 'Classic chino pants in various colors.',
    price: 54.99,
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=300&h=400&fit=crop',
    category: 'Men',
    sizes: ['30', '32', '34', '36'],
    stock: 55
  },
  {
    name: 'Striped Polo Shirt',
    description: 'Breathable polo shirt with striped pattern.',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=300&h=400&fit=crop',
    category: 'Men',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 40
  },
  {
    name: 'Wrap Maxi Dress',
    description: 'Elegant wrap-style maxi dress for special occasions.',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=300&h=400&fit=crop',
    category: 'Women',
    sizes: ['XS', 'S', 'M', 'L'],
    stock: 25
  },
  {
    name: 'Athletic Shorts',
    description: 'Moisture-wicking athletic shorts with inner liner.',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=300&h=400&fit=crop',
    category: 'Men',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 65
  },
  {
    name: 'Cashmere Sweater',
    description: 'Luxurious cashmere blend sweater.',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&h=400&fit=crop',
    category: 'Women',
    sizes: ['XS', 'S', 'M'],
    stock: 15
  },
  {
    name: 'Graphic Hoodie',
    description: 'Hoodie with bold graphic print.',
    price: 55.99,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&h=400&fit=crop',
    category: 'Unisex',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 50
  },
  {
    name: 'Linen Button-Down',
    description: 'Breathable linen shirt for warm weather.',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300&h=400&fit=crop',
    category: 'Men',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 35
  },
  {
    name: 'Kids Winter Coat',
    description: 'Warm waterproof coat for cold weather.',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=300&h=400&fit=crop',
    category: 'Kids',
    sizes: ['S', 'M', 'L'],
    stock: 40
  },
  {
    name: 'High-Waisted Jeans',
    description: 'Stretch denim high-waisted jeans.',
    price: 65.99,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300&h=400&fit=crop',
    category: 'Women',
    sizes: ['26', '28', '30', '32'],
    stock: 45
  },
  {
    name: 'Performance Tee',
    description: 'Athletic performance t-shirt with moisture control.',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=400&fit=crop',
    category: 'Men',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    stock: 75
  },
  {
    name: 'Silk Blouse',
    description: 'Elegant silk blouse for formal occasions.',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=300&h=400&fit=crop',
    category: 'Women',
    sizes: ['XS', 'S', 'M'],
    stock: 20
  },
  {
    name: 'Cargo Shorts',
    description: 'Utility cargo shorts with multiple pockets.',
    price: 44.99,
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=400&fit=crop',
    category: 'Men',
    sizes: ['30', '32', '34', '36'],
    stock: 50
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert new products
    await Product.insertMany(products);
    console.log(`Inserted ${products.length} products`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();