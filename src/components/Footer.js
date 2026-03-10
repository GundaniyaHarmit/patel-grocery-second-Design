import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="bg-body-tertiary text-center text-lg-start mt-auto py-4 border-top">
      <Container>
        <Row>
          <Col lg={6} md={12} className="mb-4 mb-md-0">
            <h5 className="text-uppercase fw-bold">Patel Grocery Shop</h5>
            <p>
              Your one-stop destination for fresh and organic groceries, delivered straight to your doorstep.
            </p>
          </Col>
          <Col lg={3} md={6} className="mb-4 mb-md-0">
            <h5 className="text-uppercase">Links</h5>
            <ul className="list-unstyled mb-0">
              <li><a href="/" className="text-body text-decoration-none">Home</a></li>
              <li><a href="/products" className="text-body text-decoration-none">Products</a></li>
              <li><a href="/about" className="text-body text-decoration-none">About Us</a></li>
              <li><a href="/contact" className="text-body text-decoration-none">Contact Us</a></li>
            </ul>
          </Col>
          <Col lg={3} md={6} className="mb-4 mb-md-0">
            <h5 className="text-uppercase">Contact</h5>
            <ul className="list-unstyled mb-0 text-body">
              <li>123 Grocery Lane, City</li>
              <li>Phone: +1 234 567 890</li>
              <li>Email: support@patelgrocery.com</li>
            </ul>
          </Col>
        </Row>
      </Container>
      <div className="text-center p-3" style={{ backgroundColor: 'rgba(0, 0, 0, 0.05)' }}>
        © {new Date().getFullYear()} Copyright: Patel Grocery Shop
      </div>
    </footer>
  );
};

export default Footer;
