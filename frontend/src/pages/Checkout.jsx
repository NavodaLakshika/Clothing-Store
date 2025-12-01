import { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FaCreditCard, FaCheckCircle } from 'react-icons/fa';
import { ordersAPI } from '../services/api';
import { formatPrice, calculateCartTotal } from '../utils/helpers';
import { useAuth } from '../contexts/AuthContext';
import ProtectedRoute from '../components/ProtectedRoute';
import { toast } from 'react-toastify';

const Checkout = () => {
  const [formData, setFormData] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'USA',
  });
  const [loading, setLoading] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  
  const { user } = useAuth();
  const navigate = useNavigate();

  // In a real app, you'd fetch cart from context or API
  const cartTotal = calculateCartTotal(cartItems);
  const shipping = 5.99;
  const total = cartTotal + shipping;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await ordersAPI.checkout({
        shippingAddress: formData
      });
      
      toast.success('Order placed successfully!');
      navigate('/orders');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Checkout failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute>
      <Container className="py-4">
        <h1 className="mb-4">Checkout</h1>
        
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col lg={8}>
              <Card className="mb-4">
                <Card.Body>
                  <h5 className="mb-4">
                    <FaCreditCard className="me-2" />
                    Shipping Information
                  </h5>
                  
                  <Row>
                    <Col md={6} className="mb-3">
                      <Form.Label>Full Name</Form.Label>
                      <Form.Control
                        type="text"
                        value={user?.name || ''}
                        readOnly
                      />
                    </Col>
                    
                    <Col md={6} className="mb-3">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="email"
                        value={user?.email || ''}
                        readOnly
                      />
                    </Col>
                  </Row>
                  
                  <Form.Group className="mb-3">
                    <Form.Label>Street Address</Form.Label>
                    <Form.Control
                      type="text"
                      name="street"
                      value={formData.street}
                      onChange={handleChange}
                      required
                      placeholder="123 Main St"
                    />
                  </Form.Group>
                  
                  <Row>
                    <Col md={6} className="mb-3">
                      <Form.Label>City</Form.Label>
                      <Form.Control
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                        placeholder="New York"
                      />
                    </Col>
                    
                    <Col md={3} className="mb-3">
                      <Form.Label>State</Form.Label>
                      <Form.Control
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        required
                        placeholder="NY"
                      />
                    </Col>
                    
                    <Col md={3} className="mb-3">
                      <Form.Label>ZIP Code</Form.Label>
                      <Form.Control
                        type="text"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleChange}
                        required
                        placeholder="10001"
                      />
                    </Col>
                  </Row>
                  
                  <Form.Group className="mb-3">
                    <Form.Label>Country</Form.Label>
                    <Form.Control
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                </Card.Body>
              </Card>
              
              <Card>
                <Card.Body>
                  <h5 className="mb-4">Payment Information</h5>
                  
                  <Alert variant="info">
                    <FaCheckCircle className="me-2" />
                    This is a demo store. No real payment required.
                  </Alert>
                  
                  <Form.Group className="mb-3">
                    <Form.Label>Card Number</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="4242 4242 4242 4242"
                      defaultValue="4242 4242 4242 4242"
                      readOnly
                    />
                  </Form.Group>
                  
                  <Row>
                    <Col md={6} className="mb-3">
                      <Form.Label>Expiration Date</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="12/25"
                        defaultValue="12/25"
                        readOnly
                      />
                    </Col>
                    
                    <Col md={6} className="mb-3">
                      <Form.Label>CVV</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="123"
                        defaultValue="123"
                        readOnly
                      />
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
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
                  
                  <div className="d-flex justify-content-between mb-2">
                    <span>Tax</span>
                    <span>{formatPrice(cartTotal * 0.08)}</span>
                  </div>
                  
                  <hr />
                  
                  <div className="d-flex justify-content-between mb-4">
                    <strong>Total</strong>
                    <strong>{formatPrice(total + (cartTotal * 0.08))}</strong>
                  </div>
                  
                  <Button 
                    variant="success" 
                    size="lg" 
                    type="submit"
                    className="w-100"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Spinner
                          as="span"
                          animation="border"
                          size="sm"
                          role="status"
                          aria-hidden="true"
                          className="me-2"
                        />
                        Processing...
                      </>
                    ) : (
                      'Place Order'
                    )}
                  </Button>
                  
                  <div className="mt-3">
                    <small className="text-muted">
                      By placing your order, you agree to our Terms of Service and Privacy Policy.
                    </small>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Form>
      </Container>
    </ProtectedRoute>
  );
};

export default Checkout;