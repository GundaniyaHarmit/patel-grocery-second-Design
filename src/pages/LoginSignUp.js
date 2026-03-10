import React, { useState, useContext } from 'react';
import { Container, Row, Col, Form, Button, Alert, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FaUserCircle } from 'react-icons/fa';

const LoginSignUp = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // If login mode, hit mock API. If signup, just simulate success for now
    if (isLogin) {
      fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      .then(res => res.json())
      .then(data => {
        if (data.token) {
          login(data.user, data.token);
          navigate('/');
        } else {
          setError(data.message || 'Login failed');
        }
      })
      .catch(() => setError('Server error. Ensure backend is running.'));
    } else {
      // Simulate Signup
      if (email && password) {
        login({ email, name: email.split('@')[0] }, 'mock-token-signup');
        navigate('/');
      } else {
        setError('Please enter valid details');
      }
    }
  };

  return (
    <Container className="py-5 min-vh-50 d-flex align-items-center justify-content-center">
      <Row className="w-100 justify-content-center">
        <Col md={8} lg={5}>
          <Card className="shadow-lg border-0 rounded-4 overflow-hidden">
            <div className="bg-primary text-white text-center p-4 py-5">
              <FaUserCircle size={60} className="mb-3" />
              <h2 className="fw-bold m-0">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
            </div>
            <Card.Body className="p-5 bg-body-tertiary">
              {error && <Alert variant="danger">{error}</Alert>}
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">Email Address</Form.Label>
                  <Form.Control 
                    type="email" 
                    placeholder="name@example.com" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="py-2"
                  />
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label className="fw-semibold">Password</Form.Label>
                  <Form.Control 
                    type="password" 
                    placeholder="Password" 
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="py-2"
                  />
                </Form.Group>
                <Button variant="primary" type="submit" className="w-100 py-2 fw-bold mb-3 shadow-sm">
                  {isLogin ? 'Login' : 'Sign Up'}
                </Button>
                <div className="text-center">
                  <span className="text-muted">
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                  </span>
                  <Button variant="link" className="p-0 fw-bold" onClick={() => setIsLogin(!isLogin)}>
                    {isLogin ? 'Sign Up' : 'Login'}
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default LoginSignUp;
