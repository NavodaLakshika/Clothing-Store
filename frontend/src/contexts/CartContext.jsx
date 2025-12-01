import React, { createContext, useState, useContext, useEffect } from 'react';
import { cartAPI } from '../services/api';
import { useAuth } from './AuthContext';
import { 
  getGuestCart, 
  saveGuestCart, 
  clearGuestCart,
  mergeCarts 
} from '../utils/helpers';
import { toast } from 'react-toastify';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, isAuthenticated } = useAuth();

  // Load cart on initial render and when auth state changes
  useEffect(() => {
    loadCart();
  }, [isAuthenticated]);

  const loadCart = async () => {
    setLoading(true);
    try {
      if (isAuthenticated && user) {
        // Load user cart from API
        const response = await cartAPI.getCart();
        setCartItems(response.data);
      } else {
        // Load guest cart from localStorage
        const guestCart = getGuestCart();
        setCartItems(guestCart);
      }
    } catch (error) {
      console.error('Failed to load cart:', error);
      toast.error('Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  // Sync guest cart with user cart on login
  const syncCart = async () => {
    if (!isAuthenticated) return;
    
    const guestCart = getGuestCart();
    if (guestCart.length === 0) return;

    try {
      // Convert guest cart items to sync format
      const itemsToSync = guestCart.map(item => ({
        productId: item.product?._id || item.productId,
        size: item.size,
        qty: item.qty
      }));

      await cartAPI.syncCart(itemsToSync);
      clearGuestCart();
      
      // Reload cart from server
      await loadCart();
      
      toast.success('Cart synced successfully');
    } catch (error) {
      console.error('Failed to sync cart:', error);
      toast.error('Failed to sync cart');
    }
  };

  const addToCart = async (product, size, qty = 1) => {
    try {
      if (isAuthenticated) {
        // Add to user cart via API
        await cartAPI.addToCart({
          productId: product._id,
          size,
          qty
        });
        
        // Reload cart
        await loadCart();
      } else {
        // Add to guest cart in localStorage
        const guestCart = getGuestCart();
        
        // Check if item already exists
        const existingIndex = guestCart.findIndex(
          item => item.productId === product._id && item.size === size
        );
        
        let updatedCart;
        if (existingIndex > -1) {
          // Update quantity
          updatedCart = [...guestCart];
          updatedCart[existingIndex].qty += qty;
        } else {
          // Add new item
          updatedCart = [...guestCart, {
            _id: Date.now().toString(), // Temporary ID for guest items
            productId: product._id,
            product: {
              _id: product._id,
              name: product.name,
              price: product.price,
              image: product.image
            },
            size,
            qty
          }];
        }
        
        saveGuestCart(updatedCart);
        setCartItems(updatedCart);
      }
      
      toast.success(`${product.name} added to cart`);
      return true;
    } catch (error) {
      console.error('Failed to add to cart:', error);
      toast.error(error.response?.data?.message || 'Failed to add to cart');
      return false;
    }
  };

  const updateCartItem = async (itemId, qty) => {
    try {
      if (isAuthenticated) {
        // Update user cart via API
        await cartAPI.updateCartItem(itemId, qty);
        await loadCart();
      } else {
        // Update guest cart in localStorage
        const guestCart = getGuestCart();
        const updatedCart = guestCart.map(item => 
          item._id === itemId ? { ...item, qty } : item
        );
        
        // Remove if quantity is 0 or less
        const filteredCart = updatedCart.filter(item => item.qty > 0);
        saveGuestCart(filteredCart);
        setCartItems(filteredCart);
      }
      
      toast.success('Cart updated');
      return true;
    } catch (error) {
      console.error('Failed to update cart:', error);
      toast.error('Failed to update cart');
      return false;
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      if (isAuthenticated) {
        // Remove from user cart via API
        await cartAPI.removeFromCart(itemId);
        await loadCart();
      } else {
        // Remove from guest cart in localStorage
        const guestCart = getGuestCart();
        const updatedCart = guestCart.filter(item => item._id !== itemId);
        saveGuestCart(updatedCart);
        setCartItems(updatedCart);
      }
      
      toast.success('Item removed from cart');
      return true;
    } catch (error) {
      console.error('Failed to remove from cart:', error);
      toast.error('Failed to remove from cart');
      return false;
    }
  };

  const clearCart = async () => {
    try {
      if (isAuthenticated) {
        // Clear user cart by removing all items one by one
        // (You might want to add a clear cart endpoint in backend)
        for (const item of cartItems) {
          await cartAPI.removeFromCart(item._id);
        }
      } else {
        clearGuestCart();
      }
      
      setCartItems([]);
      toast.success('Cart cleared');
      return true;
    } catch (error) {
      console.error('Failed to clear cart:', error);
      toast.error('Failed to clear cart');
      return false;
    }
  };

  const getCartCount = () => {
    return cartItems.reduce((total, item) => total + item.qty, 0);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = item.product?.price || 0;
      return total + (price * item.qty);
    }, 0);
  };

  const value = {
    cartItems,
    loading,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    loadCart,
    syncCart,
    getCartCount,
    getCartTotal,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};