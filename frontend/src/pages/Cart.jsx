import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Alert, Spinner } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { FaShoppingBag, FaArrowRight } from 'react-icons/fa';
import { cartAPI } from '../services/api';
import CartItem from '../components/CartItem';
import { formatPrice, calculateCartTotal } from '../utils/helpers';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, [isAuthenticated]);

  const fetchCart = async () => {
    setLoading(true);
    try {
      if (isAuthenticated) {
        const response = await cartAPI.getCart();
        setCartItems(response.data);
      } else {
        // For guest users, get cart from localStorage
        const guestCart = JSON.parse(localStorage.getItem('guestCart') || '[]');
        setCartItems(guestCart);
      }
    } catch (error) {
      toast.error('Failed to load cart');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQuantity = async (itemId, qty) => {
    try {
      if (isAuthenticated) {
        await cartAPI.updateCartItem(itemId, qty);
        const updatedCart = cartItems.map(item => 
          item._id === itemId ? { ...item, qty } : item
        );
        setCartItems(updatedCart);
      } else {
        // Update guest cart in localStorage
        const updatedCart = cartItems.map(item => 
          item._id === itemId ? { ...item, qty } : item
        );
        setCartItems(updatedCart);
        localStorage.setItem('guestCart', JSON.stringify(updatedCart));
      }
      toast.success('Cart updated');
    } catch (error) {
      toast.error('Failed to update cart');
    }
  };

  const handleRemoveItem = async (itemId) => {
    try {
      if (isAuthenticated) {
        await cartAPI.removeFromCart(itemId);
        const updatedCart = cartItems.filter(item => item._id !== itemId);
        setCartItems(updatedCart);
      } else {
        const updatedCart = cartItems.filter(item => item._id !== itemId);
        setCartItems(updatedCart);
        localStorage.setItem('guestCart', JSON.stringify(updatedCart));
      }
      toast.success('Item removed from cart');
    } catch (error) {
      toast.error('Failed to remove item');
    }
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    
    if (isAuthenticated) {
      navigate('/checkout');
    } else {
      navigate('/login', { state: { from: '/checkout' } });
    }
  };

  const cartTotal = calculateCartTotal(cartItems);
  const shipping = cartTotal > 0 ? 5.99 : 0;
  const total = cartTotal + shipping;

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <h1 className="mb-4">Shopping Cart</h1>
      
      {cartItems.length === 0 ? (
        <div className="text-center py-5">
          <FaShoppingBag size={64} className="text-muted mb-3" />
          <h3>Your cart is empty</h3>
          <p className="text-muted mb-4">Add some items to your cart to get started</p>
          <Link to="/products">
            <Button variant="primary">
              Continue Shopping
            </Button>
          </Link>
        </div>
      ) : (
        <Row>
          <Col lg={8}>
            <Card className="mb-4">
              <Card.Body>
                {cartItems.map((item) => (
                  <CartItem
                    key={item._id}
                    item={item}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemove={handleRemoveItem}
                  />
                ))}
              </Card.Body>
            </Card>
            
            <div className="d-flex justify-content-between mb-4">
              <Link to="/products">
                <Button variant="outline-primary">
                  Continue Shopping
                </Button>
              </Link>
              
              {!isAuthenticated && (
                <Alert variant="info" className="mb-0">
                  <Alert.Heading className="h6">
                    Want to save your cart?
                  </Alert.Heading>
                  <Link to="/login" className="alert-link">
                    Login or Register
                  </Link>{' '}
                  to save your cart across devices.
                </Alert>
              )}
            </div>
          </Col>
          
          <Col lg={4}>
            <Card className="sticky-top" style={{ top: '20px' }}>
              <Card.Body>
                <h5 className="mb-4">Order Summary</h5>
                
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                
                <div className="d-flex justify-content-between mb-2">
                  <span>Shipping</span>
                  <span>{formatPrice(shipping)}</span>
                </div>
                
                <hr />
                
                <div className="d-flex justify-content-between mb-4">
                  <strong>Total</strong>
                  <strong>{formatPrice(total)}</strong>
                </div>
                
                <Button 
                  variant="primary" 
                  size="lg" 
                  className="w-100"
                  onClick={handleCheckout}
                >
                  Proceed to Checkout
                  <FaArrowRight className="ms-2" />
                </Button>
                
                <div className="mt-3 text-center">
                  <small className="text-muted">
                    Free shipping on orders over $50
                  </small>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default Cart;