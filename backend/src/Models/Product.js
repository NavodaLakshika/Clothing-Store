const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  image: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Men', 'Women', 'Kids', 'Unisex']
  },
  sizes: [{
    type: String,
    // Remove enum validation to allow any size string
    // This is more flexible for different product types
  }],
  stock: {
    type: Number,
    default: 100,
    min: 0
  }
}, {
  timestamps: true
});

// Index for search
ProductSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.model('Product', ProductSchema);