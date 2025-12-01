import { Card, Button, Badge } from 'react-bootstrap';
import { FaStar, FaCartPlus } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/helpers';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <Card className="h-100 shadow-sm">
      <Card.Img 
        variant="top" 
        src={product.image} 
        alt={product.name}
        style={{ height: '200px', objectFit: 'cover' }}
      />
      <Card.Body className="d-flex flex-column">
        <div className="mb-2">
          <Badge bg="secondary">{product.category}</Badge>
        </div>
        <Card.Title className="fs-6 mb-2">
          <Link to={`/products/${product._id}`} className="text-decoration-none text-dark">
            {product.name}
          </Link>
        </Card.Title>
        <Card.Text className="text-muted small mb-2" style={{ flex: 1 }}>
          {product.description.length > 60 
            ? `${product.description.substring(0, 60)}...` 
            : product.description}
        </Card.Text>
        <div className="d-flex justify-content-between align-items-center mt-auto">
          <div>
            <span className="fw-bold fs-5">{formatPrice(product.price)}</span>
            <div className="text-warning small">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
          </div>
          <Button 
            variant="primary" 
            size="sm"
            onClick={() => onAddToCart(product)}
          >
            <FaCartPlus /> Add
          </Button>
        </div>
        <div className="mt-2">
          <small className="text-muted">
            Sizes: {product.sizes.join(', ')}
          </small>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;