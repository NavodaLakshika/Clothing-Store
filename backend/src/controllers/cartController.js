const User = require('../Models/User');
const Product = require('../Models/Product');

// Get cart
const getCart = async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate('cart.product');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user.cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Add to cart
const addToCart = async (req, res) => {
  try {
    const { productId, size, qty = 1 } = req.body;

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Check if size is available
    if (!product.sizes.includes(size)) {
      return res.status(400).json({ message: 'Size not available' });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if item already in cart
    const existingItemIndex = user.cart.findIndex(
      item => item.product.toString() === productId && item.size === size
    );

    if (existingItemIndex > -1) {
      // Update quantity
      user.cart[existingItemIndex].qty += Number(qty);
    } else {
      // Add new item
      user.cart.push({
        product: productId,
        size,
        qty: Number(qty)
      });
    }

    await user.save();
    
    // Populate product details before returning
    await user.populate('cart.product');
    res.json(user.cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update cart item
const updateCartItem = async (req, res) => {
  try {
    const { itemId } = req.params;
    const { qty } = req.body;

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const itemIndex = user.cart.findIndex(
      item => item._id.toString() === itemId
    );

    if (itemIndex === -1) {
      return res.status(404).json({ message: 'Item not found in cart' });
    }

    if (qty < 1) {
      // Remove item if quantity is 0 or less
      user.cart.splice(itemIndex, 1);
    } else {
      user.cart[itemIndex].qty = qty;
    }

    await user.save();
    await user.populate('cart.product');
    res.json(user.cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Remove from cart
const removeFromCart = async (req, res) => {
  try {
    const { itemId } = req.params;

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.cart = user.cart.filter(
      item => item._id.toString() !== itemId
    );

    await user.save();
    await user.populate('cart.product');
    res.json(user.cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Sync guest cart with user cart
const syncCart = async (req, res) => {
  try {
    const { items } = req.body; // [{ productId, size, qty }]

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Merge guest cart items with user cart
    for (const guestItem of items) {
      const existingItemIndex = user.cart.findIndex(
        item => item.product.toString() === guestItem.productId && 
               item.size === guestItem.size
      );

      if (existingItemIndex > -1) {
        // Update quantity
        user.cart[existingItemIndex].qty += guestItem.qty;
      } else {
        // Add new item
        user.cart.push({
          product: guestItem.productId,
          size: guestItem.size,
          qty: guestItem.qty
        });
      }
    }

    await user.save();
    await user.populate('cart.product');
    res.json(user.cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  syncCart
};