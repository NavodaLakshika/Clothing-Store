import { useState, useEffect } from 'react';
import { Container, Table, Badge, Button, Spinner, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaEye } from 'react-icons/fa';
import { ordersAPI } from '../services/api';
import { formatPrice } from '../utils/helpers';
import ProtectedRoute from '../components/ProtectedRoute';
import { toast } from 'react-toastify';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await ordersAPI.getOrders();
      setOrders(response.data);
    } catch (error) {
      toast.error('Failed to load orders');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const variants = {
      'Pending': 'warning',
      'Processing': 'info',
      'Shipped': 'primary',
      'Delivered': 'success',
      'Cancelled': 'danger',
    };
    return <Badge bg={variants[status]}>{status}</Badge>;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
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

  return (
    <ProtectedRoute>
      <Container className="py-4">
        <h1 className="mb-4">My Orders</h1>
        
        {orders.length === 0 ? (
          <div className="text-center py-5">
            <Alert variant="info">
              <Alert.Heading>No orders yet</Alert.Heading>
              <p>
                You haven't placed any orders. Start shopping to see your orders here.
              </p>
              <Link to="/products">
                <Button variant="primary">Shop Now</Button>
              </Link>
            </Alert>
          </div>
        ) : (
          <div className="table-responsive">
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Date</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td>
                      <small className="text-muted">#{order._id.slice(-8)}</small>
                    </td>
                    <td>{formatDate(order.orderDate)}</td>
                    <td>{order.items.length} items</td>
                    <td>{formatPrice(order.total)}</td>
                    <td>{getStatusBadge(order.status)}</td>
                    <td>
                      <Link to={`/orders/${order._id}`}>
                        <Button variant="outline-primary" size="sm">
                          <FaEye className="me-1" />
                          View
                        </Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        )}
      </Container>
    </ProtectedRoute>
  );
};

export default Orders;