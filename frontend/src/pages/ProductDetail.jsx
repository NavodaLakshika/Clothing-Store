import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Image, Button, Form, Spinner, Alert } from 'react-bootstrap';
import { FaStar, FaShoppingCart, FaArrowLeft } from 'react-icons/fa';
import { productsAPI } from '../services/api';
import { formatPrice } from '../utils/helpers';
import { toast } from 'react-toastify';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await productsAPI.getProductById(id);
      setProduct(response.data);
      if (response.data.sizes.length > 0) {
        setSelectedSize(response.data.sizes[0]);
      }
    } catch (error) {
      toast.error('Failed to load product');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('Please select a size');
      return;
    }

    // This will be implemented with cart context
    toast.success(`Added ${product.name} to cart`);
  };

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          Product not found
        </Alert>
        <Button variant="outline-primary" onClick={() => navigate('/products')}>
          <FaArrowLeft className="me-2" />
          Back to Products
        </Button>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Button 
        variant="outline-secondary" 
        onClick={() => navigate('/products')}
        className="mb-4"
      >
        <FaArrowLeft className="me-2" />
        Back to Products
      </Button>

      <Row>
        <Col lg={6} className="mb-4">
          <Image 
            src={product.image} 
            alt={product.name}
            fluid
            rounded
            className="shadow"
            style={{ height: '400px', objectFit: 'cover', width: '100%' }}
          />
        </Col>

        <Col lg={6}>
          <div className="mb-3">
            <span className="badge bg-secondary">{product.category}</span>
          </div>
          
          <h1 className="mb-3">{product.name}</h1>
          
          <div className="text-warning mb-3">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <span className="text-muted ms-2">(4.5)</span>
          </div>
          
          <h2 className="mb-4 text-primary">{formatPrice(product.price)}</h2>
          
          <p className="mb-4">{product.description}</p>
          
          <div className="mb-4">
            <h5>Select Size</h5>
            <div className="d-flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <Button
                  key={size}
                  variant={selectedSize === size ? 'primary' : 'outline-primary'}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </Button>
              ))}
            </div>
          </div>
          
          <div className="mb-4">
            <h5>Quantity</h5>
            <div className="d-flex align-items-center" style={{ width: '150px' }}>
              <Button 
                variant="outline-secondary"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                -
              </Button>
              <Form.Control
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="mx-2 text-center"
                min="1"
              />
              <Button 
                variant="outline-secondary"
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </Button>
            </div>
          </div>
          
          <div className="d-grid gap-2">
            <Button 
              variant="primary" 
              size="lg"
              onClick={handleAddToCart}
              disabled={!selectedSize}
            >
              <FaShoppingCart className="me-2" />
              Add to Cart - {formatPrice(product.price * quantity)}
            </Button>
            
            <Button variant="outline-success" size="lg">
              Buy Now
            </Button>
          </div>
          
          <div className="mt-4 pt-4 border-top">
            <h5>Product Details</h5>
            <ul className="list-unstyled">
              <li><strong>Category:</strong> {product.category}</li>
              <li><strong>Available Sizes:</strong> {product.sizes.join(', ')}</li>
              <li><strong>Stock:</strong> {product.stock} items available</li>
            </ul>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ProductDetail;