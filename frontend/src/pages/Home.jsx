import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

const Home = () => {
  return (
    <Container>
      {/* Hero Section */}
      <div className="bg-dark text-white p-5 rounded mb-5" style={{
        background: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&h=400&fit=crop)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        <h1 className="display-4 fw-bold">Welcome to Clothing Store</h1>
        <p className="lead">Discover the latest fashion trends for Men, Women, and Kids</p>
        <Link to="/products">
          <Button variant="light" size="lg" className="mt-3">
            Shop Now <FaArrowRight className="ms-2" />
          </Button>
        </Link>
      </div>

      {/* Features */}
      <Row className="mb-5">
        <Col md={4} className="text-center mb-4">
          <div className="p-4 border rounded">
            <h3>🚚 Free Shipping</h3>
            <p>On orders over $50</p>
          </div>
        </Col>
        <Col md={4} className="text-center mb-4">
          <div className="p-4 border rounded">
            <h3>🔄 Easy Returns</h3>
            <p>30-day return policy</p>
          </div>
        </Col>
        <Col md={4} className="text-center mb-4">
          <div className="p-4 border rounded">
            <h3>🛡️ Secure Payment</h3>
            <p>100% secure payment</p>
          </div>
        </Col>
      </Row>

      {/* Categories */}
      <h2 className="mb-4">Shop by Category</h2>
      <Row>
        <Col md={4} className="mb-4">
          <Link to="/products?category=Men" className="text-decoration-none">
            <div className="card text-white">
              <img 
                src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=300&fit=crop" 
                className="card-img" 
                alt="Men" 
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <div className="card-img-overlay d-flex align-items-center justify-content-center bg-dark bg-opacity-50">
                <h3 className="card-title">Men</h3>
              </div>
            </div>
          </Link>
        </Col>
        <Col md={4} className="mb-4">
          <Link to="/products?category=Women" className="text-decoration-none">
            <div className="card text-white">
              <img 
                src="https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?w=400&h=300&fit=crop" 
                className="card-img" 
                alt="Women" 
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <div className="card-img-overlay d-flex align-items-center justify-content-center bg-dark bg-opacity-50">
                <h3 className="card-title">Women</h3>
              </div>
            </div>
          </Link>
        </Col>
        <Col md={4} className="mb-4">
          <Link to="/products?category=Kids" className="text-decoration-none">
            <div className="card text-white">
              <img 
                src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=300&fit=crop" 
                className="card-img" 
                alt="Kids" 
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <div className="card-img-overlay d-flex align-items-center justify-content-center bg-dark bg-opacity-50">
                <h3 className="card-title">Kids</h3>
              </div>
            </div>
          </Link>
        </Col>
      </Row>
    </Container>
  );
};

export default Home;