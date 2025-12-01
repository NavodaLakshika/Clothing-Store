import { Button, Form, Row, Col, Image } from 'react-bootstrap';
import { FaTrash, FaPlus, FaMinus } from 'react-icons/fa';
import { formatPrice } from '../utils/helpers';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const handleQuantityChange = (newQty) => {
    if (newQty >= 1) {
      onUpdateQuantity(item._id, newQty);
    }
  };

  return (
    <Row className="align-items-center border-bottom py-3">
      <Col md={2}>
        <Image 
          src={item.product?.image} 
          alt={item.product?.name}
          fluid
          rounded
          style={{ height: '80px', objectFit: 'cover' }}
        />
      </Col>
      
      <Col md={4}>
        <h6 className="mb-1">{item.product?.name}</h6>
        <small className="text-muted">Size: {item.size}</small>
      </Col>
      
      <Col md={2}>
        <div className="d-flex align-items-center">
          <Button 
            variant="outline-secondary" 
            size="sm"
            onClick={() => handleQuantityChange(item.qty - 1)}
            disabled={item.qty <= 1}
          >
            <FaMinus />
          </Button>
          
          <Form.Control
            type="number"
            value={item.qty}
            onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
            min="1"
            className="mx-2 text-center"
            style={{ width: '60px' }}
          />
          
          <Button 
            variant="outline-secondary" 
            size="sm"
            onClick={() => handleQuantityChange(item.qty + 1)}
          >
            <FaPlus />
          </Button>
        </div>
      </Col>
      
      <Col md={2}>
        <div className="text-end">
          <div className="fw-bold">{formatPrice(item.product?.price || 0)}</div>
          <small className="text-muted">
            Total: {formatPrice((item.product?.price || 0) * item.qty)}
          </small>
        </div>
      </Col>
      
      <Col md={2} className="text-end">
        <Button
          variant="outline-danger"
          size="sm"
          onClick={() => onRemove(item._id)}
        >
          <FaTrash />
        </Button>
      </Col>
    </Row>
  );
};

export default CartItem;