// Format price
export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
};

// Calculate cart total
export const calculateCartTotal = (cartItems) => {
  return cartItems.reduce((total, item) => {
    return total + (item.product?.price || 0) * item.qty;
  }, 0);
};

// Get cart from localStorage
export const getGuestCart = () => {
  const cart = localStorage.getItem('guestCart');
  return cart ? JSON.parse(cart) : [];
};

// Save cart to localStorage
export const saveGuestCart = (cart) => {
  localStorage.setItem('guestCart', JSON.stringify(cart));
};

// Clear guest cart
export const clearGuestCart = () => {
  localStorage.removeItem('guestCart');
};

// Merge guest cart with user cart
export const mergeCarts = (guestCart, userCart) => {
  const merged = [...userCart];
  
  guestCart.forEach(guestItem => {
    const existingIndex = merged.findIndex(
      item => item.product?._id === guestItem.productId && item.size === guestItem.size
    );
    
    if (existingIndex > -1) {
      merged[existingIndex].qty += guestItem.qty;
    } else {
      merged.push({
        product: { _id: guestItem.productId },
        size: guestItem.size,
        qty: guestItem.qty
      });
    }
  });
  
  return merged;
};