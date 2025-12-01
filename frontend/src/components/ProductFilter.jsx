import { useState } from 'react';
import { Form, Row, Col, Button } from 'react-bootstrap';

const ProductFilter = ({ onFilter, loading }) => {
  const [filters, setFilters] = useState({
    q: '',
    category: '',
    size: '',
    priceMin: '',
    priceMax: '',
  });

  const categories = ['Men', 'Women', 'Kids', 'Unisex'];
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilter(filters);
  };

  const handleReset = () => {
    setFilters({
      q: '',
      category: '',
      size: '',
      priceMin: '',
      priceMax: '',
    });
    onFilter({});
  };

  return (
    <Form onSubmit={handleSubmit} className="p-3 border rounded bg-light">
      <Row>
        <Col md={12}>
          <Form.Group className="mb-3">
            <Form.Label>Search</Form.Label>
            <Form.Control
              type="text"
              name="q"
              placeholder="Search products..."
              value={filters.q}
              onChange={handleChange}
            />
          </Form.Group>
        </Col>
        
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Category</Form.Label>
            <Form.Select
              name="category"
              value={filters.category}
              onChange={handleChange}
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
        
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Size</Form.Label>
            <Form.Select
              name="size"
              value={filters.size}
              onChange={handleChange}
            >
              <option value="">All Sizes</option>
              {sizes.map(size => (
                <option key={size} value={size}>{size}</option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
        
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Min Price</Form.Label>
            <Form.Control
              type="number"
              name="priceMin"
              placeholder="0"
              value={filters.priceMin}
              onChange={handleChange}
              min="0"
            />
          </Form.Group>
        </Col>
        
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Max Price</Form.Label>
            <Form.Control
              type="number"
              name="priceMax"
              placeholder="1000"
              value={filters.priceMax}
              onChange={handleChange}
              min="0"
            />
          </Form.Group>
        </Col>
        
        <Col md={6}>
          <Button 
            variant="primary" 
            type="submit" 
            className="w-100"
            disabled={loading}
          >
            Apply Filters
          </Button>
        </Col>
        
        <Col md={6}>
          <Button 
            variant="outline-secondary" 
            onClick={handleReset}
            className="w-100"
          >
            Clear Filters
          </Button>
        </Col>
      </Row>
    </Form>
  );
};

export default ProductFilter;