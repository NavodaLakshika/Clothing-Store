import { useState, useEffect } from 'react';
import { Container, Row, Col, Pagination, Spinner, Alert } from 'react-bootstrap';
import { productsAPI } from '../services/api';
import ProductCard from '../components/ProductCard';
import ProductFilter from '../components/ProductFilter';
import { toast } from 'react-toastify';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({});
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 0,
  });

  useEffect(() => {
    fetchProducts();
  }, [filters, pagination.page]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = {
        ...filters,
        page: pagination.page,
        limit: pagination.limit,
      };
      
      const response = await productsAPI.getProducts(params);
      setProducts(response.data.products);
      setPagination({
        page: response.data.page,
        limit: response.data.limit,
        total: response.data.total,
        totalPages: response.data.totalPages,
      });
    } catch (error) {
      toast.error('Failed to load products');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = (newFilters) => {
    setFilters(newFilters);
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const handlePageChange = (pageNumber) => {
    setPagination(prev => ({ ...prev, page: pageNumber }));
  };

  const handleAddToCart = (product) => {
    // This will be implemented with cart context
    toast.info(`Added ${product.name} to cart`);
  };

  const renderPagination = () => {
    const items = [];
    for (let number = 1; number <= pagination.totalPages; number++) {
      items.push(
        <Pagination.Item
          key={number}
          active={number === pagination.page}
          onClick={() => handlePageChange(number)}
        >
          {number}
        </Pagination.Item>
      );
    }
    
    return (
      <div className="d-flex justify-content-center mt-5">
        <Pagination>
          <Pagination.Prev 
            disabled={pagination.page === 1}
            onClick={() => handlePageChange(pagination.page - 1)}
          />
          {items}
          <Pagination.Next 
            disabled={pagination.page === pagination.totalPages}
            onClick={() => handlePageChange(pagination.page + 1)}
          />
        </Pagination>
      </div>
    );
  };

  return (
    <Container className="py-4">
      <h1 className="mb-4">Products</h1>
      
      <Row>
        <Col lg={3} className="mb-4">
          <ProductFilter onFilter={handleFilter} loading={loading} />
        </Col>
        
        <Col lg={9}>
          {loading ? (
            <div className="text-center py-5">
              <Spinner animation="border" role="status">
                <span className="visually-hidden">Loading...</span>
              </Spinner>
            </div>
          ) : products.length === 0 ? (
            <Alert variant="info">
              No products found. Try different filters.
            </Alert>
          ) : (
            <>
              <div className="mb-3">
                Showing {products.length} of {pagination.total} products
              </div>
              
              <Row>
                {products.map((product) => (
                  <Col key={product._id} sm={6} md={6} lg={4} className="mb-4">
                    <ProductCard 
                      product={product} 
                      onAddToCart={handleAddToCart}
                    />
                  </Col>
                ))}
              </Row>
              
              {pagination.totalPages > 1 && renderPagination()}
            </>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default Products;