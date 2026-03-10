import React, { useContext } from 'react';
import { Navbar, Nav, Container, Badge, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaMoon, FaSun, FaUser } from 'react-icons/fa';
import { ThemeContext } from '../context/ThemeContext';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const Header = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { cart } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <Navbar bg={theme === 'dark' ? 'dark' : 'primary'} variant="dark" expand="lg" sticky="top" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-3">Patel Grocery</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/products">Products</Nav.Link>
            <Nav.Link as={Link} to="/about">About Us</Nav.Link>
            <Nav.Link as={Link} to="/contact">Contact Us</Nav.Link>
          </Nav>
          <Nav className="align-items-center">
            {user ? (
              <Nav.Link className="text-light">
                <FaUser className="me-1" /> {user.name} <Button variant="link" className="text-light p-0 ms-2" onClick={logout}>(Logout)</Button>
              </Nav.Link>
            ) : (
              <Nav.Link as={Link} to="/login" className="text-light">Login / SignUp</Nav.Link>
            )}
            <Nav.Link as={Link} to="/cart" className="position-relative text-light ms-3 me-3">
              <FaShoppingCart size={20} />
              {cartItemCount > 0 && (
                <Badge pill bg="danger" className="position-absolute top-0 start-100 translate-middle">
                  {cartItemCount}
                </Badge>
              )}
            </Nav.Link>
            <Button 
              variant={theme === 'dark' ? 'outline-light' : 'outline-warning'} 
              onClick={toggleTheme}
              className="rounded-circle d-flex align-items-center justify-content-center p-2"
              title="Toggle Dark/Light Mode"
            >
              {theme === 'light' ? <FaMoon /> : <FaSun />}
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
