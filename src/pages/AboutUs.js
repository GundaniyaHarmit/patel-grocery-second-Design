import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const AboutUs = () => {
  return (
    <Container className="py-5 min-vh-50">
      <Row className="mb-5 text-center">
        <Col>
          <h1 className="display-4 fw-bold mb-3">About Patel Grocery</h1>
          <p className="lead text-muted max-w-75 mx-auto">
            Providing fresh, high-quality groceries to our community since 2010. 
            We believe in honest pricing, organic sourcing, and exceptional customer service.
          </p>
        </Col>
      </Row>

      <Row className="mb-5 align-items-center bg-body-tertiary rounded-4 overflow-hidden shadow-sm">
        <Col md={6} className="p-0">
          <img 
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800" 
            alt="Grocery Store Front" 
            className="img-fluid object-fit-cover w-100 placeholder-wave"
            style={{ height: '400px' }}
          />
        </Col>
        <Col md={6} className="p-5">
          <h2 className="fw-bold mb-4">Our Mission</h2>
          <p className="mb-4">
            Our mission is simple: bring the freshest and finest quality food to your home. 
            We partner with local farmers and trusted suppliers to guarantee that every product 
            on our shelves meets our strict quality standards.
          </p>
          <p>
            Whether you are looking for organic fruits, farm-fresh dairy, or everyday pantry essentials,
            Patel Grocery is your reliable partner in healthy living.
          </p>
        </Col>
      </Row>

      <div className="text-center mb-5 border-bottom pb-3">
        <h2 className="fw-bold">Why Choose Us?</h2>
      </div>

      <Row className="g-4 text-center">
        <Col md={4}>
          <Card className="h-100 border-0 shadow-sm bg-body-tertiary py-4 transition-all hover-lift">
            <Card.Body>
              <h3 className="fs-1 mb-3">🌱</h3>
              <Card.Title className="fw-bold fs-4">Farm Fresh</Card.Title>
              <Card.Text className="text-muted">
                Directly from local farms to our store, ensuring maximum freshness and nutritional value.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100 border-0 shadow-sm bg-body-tertiary py-4 transition-all hover-lift">
            <Card.Body>
              <h3 className="fs-1 mb-3">👨‍🌾</h3>
              <Card.Title className="fw-bold fs-4">Local Community</Card.Title>
              <Card.Text className="text-muted">
                Supporting local businesses and farmers to build a stronger and healthier community together.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100 border-0 shadow-sm bg-body-tertiary py-4 transition-all hover-lift">
            <Card.Body>
              <h3 className="fs-1 mb-3">🚚</h3>
              <Card.Title className="fw-bold fs-4">Fast Delivery</Card.Title>
              <Card.Text className="text-muted">
                Efficient and careful delivery straight to your doorstep, exactly when you need it.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AboutUs;
