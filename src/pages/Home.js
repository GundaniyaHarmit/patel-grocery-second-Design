import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Button, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch products from our mock backend
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => {
        // Show only first 4 products on home page
        setFeaturedProducts(data.slice(0, 4));
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  return (
    <Container className="py-5">
      {/* Hero Section */}
      <Row className="mb-5 hero-banner p-5 align-items-center">
        <Col md={6}>
          <h1 className="display-4 fw-bold mb-3">Fresh Groceries Delivery</h1>
          <p className="lead mb-4">
            Get the freshest produce and daily essentials delivered to your door in minutes. Farm-fresh quality guaranteed.
          </p>
          <Button as={Link} to="/products" variant="primary" size="lg" className="px-4 py-2 fw-bold shadow-sm">
            Shop Now
          </Button>
        </Col>
        <Col md={6} className="text-center d-none d-md-block">
          <img 
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800" 
            alt="Fresh Vegetables" 
            className="img-fluid rounded-circle shadow-lg"
            style={{ width: '350px', height: '350px', objectFit: 'cover' }}
          />
        </Col>
      </Row>

      {/* Featured Products */}
      <div className="d-flex justify-content-between align-items-end mb-4 border-bottom pb-2">
        <h2 className="mb-0 fw-bold">Featured Products</h2>
        <Link to="/products" className="text-decoration-none">View All &rarr;</Link>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
        </div>
      ) : (
        <Row className="g-4">
          {featuredProducts.map(product => (
            <Col key={product.id} sm={6} md={4} lg={3}>
              <ProductCard product={product} />
            </Col>
          ))}
        </Row>
      )}

      {/* Benefits Section */}
      <Row className="mt-5 pt-5 text-center">
        <Col md={4} className="mb-4">
          <div className="p-4 bg-body-tertiary rounded-3 h-100 shadow-sm transition-all hover-lift">
            <h3 className="h5 fw-bold mb-3">🚚 Free Delivery</h3>
            <p className="text-muted mb-0">On all orders above $50. Quick and reliable service.</p>
          </div>
        </Col>
        <Col md={4} className="mb-4">
          <div className="p-4 bg-body-tertiary rounded-3 h-100 shadow-sm transition-all hover-lift">
            <h3 className="h5 fw-bold mb-3">🌿 100% Organic</h3>
            <p className="text-muted mb-0">Directly sourced from local farmers. Premium quality.</p>
          </div>
        </Col>
        <Col md={4} className="mb-4">
          <div className="p-4 bg-body-tertiary rounded-3 h-100 shadow-sm transition-all hover-lift">
            <h3 className="h5 fw-bold mb-3">🔒 Secure Payment</h3>
            <p className="text-muted mb-0">We ensure your transactions are safe and encrypted.</p>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Home;
