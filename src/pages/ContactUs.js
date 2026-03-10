import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

const ContactUs = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <Container className="py-5 min-vh-50">
      <Row className="mb-4 text-center">
        <Col>
          <h1 className="display-5 fw-bold mb-3">Get in Touch</h1>
          <p className="lead text-muted">We'd love to hear from you. Please fill out the form below or use our contact details.</p>
        </Col>
      </Row>

      <Row className="g-5">
        <Col md={5} className="bg-body-tertiary p-5 rounded-4 shadow-sm h-100">
          <h3 className="fw-bold mb-4">Contact Information</h3>
          <div className="d-flex align-items-center mb-4">
            <div className="bg-primary text-white rounded-circle p-3 me-3 d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px' }}>
              <FaMapMarkerAlt />
            </div>
            <div>
              <h5 className="mb-1 fw-bold">Our Location</h5>
              <p className="text-muted mb-0">123 Grocery Lane, Fresh City, FC 12345</p>
            </div>
          </div>
          
          <div className="d-flex align-items-center mb-4">
            <div className="bg-primary text-white rounded-circle p-3 me-3 d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px' }}>
              <FaPhoneAlt />
            </div>
            <div>
              <h5 className="mb-1 fw-bold">Phone Number</h5>
              <p className="text-muted mb-0">+1 (234) 567-8900</p>
            </div>
          </div>

          <div className="d-flex align-items-center">
            <div className="bg-primary text-white rounded-circle p-3 me-3 d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px' }}>
              <FaEnvelope />
            </div>
            <div>
              <h5 className="mb-1 fw-bold">Email Address</h5>
              <p className="text-muted mb-0">support@patelgrocery.com</p>
            </div>
          </div>
        </Col>

        <Col md={7}>
          <div className="p-5 border rounded-4 shadow-sm bg-body-tertiary">
            <h3 className="fw-bold mb-4">Send us a Message</h3>
            {submitted && <Alert variant="success" onClose={() => setSubmitted(false)} dismissible>Thank you! Your message has been sent successfully.</Alert>}
            
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-4">
                <Form.Label className="fw-semibold">Your Name</Form.Label>
                <Form.Control type="text" placeholder="John Doe" name="name" value={formData.name} onChange={handleChange} required className="py-2" />
              </Form.Group>
              
              <Form.Group className="mb-4">
                <Form.Label className="fw-semibold">Email Address</Form.Label>
                <Form.Control type="email" placeholder="john@example.com" name="email" value={formData.email} onChange={handleChange} required className="py-2" />
              </Form.Group>
              
              <Form.Group className="mb-4">
                <Form.Label className="fw-semibold">Message</Form.Label>
                <Form.Control as="textarea" rows={5} placeholder="How can we help you?" name="message" value={formData.message} onChange={handleChange} required />
              </Form.Group>
              
              <Button variant="primary" type="submit" className="w-100 py-3 fw-bold fs-5 shadow-sm">
                Send Message
              </Button>
            </Form>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ContactUs;
