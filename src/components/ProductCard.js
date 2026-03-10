import React, { useContext } from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { FaPlus, FaEye } from 'react-icons/fa';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <Card className="h-100 shadow-sm product-card transition-all hover-lift">
      <div className="position-relative overflow-hidden" style={{ height: '200px' }}>
        <Card.Img 
          variant="top" 
          src={product.image} 
          alt={product.name} 
          className="w-100 h-100 object-fit-cover"
        />
        <Badge bg="secondary" className="position-absolute top-0 start-0 m-2">
          {product.category}
        </Badge>
        <div className="product-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-dark bg-opacity-50 opacity-0 transition-opacity">
          <Button variant="light" className="rounded-circle me-2 p-3" onClick={() => navigate(`/products/${product.id}`)}>
            <FaEye />
          </Button>
        </div>
      </div>
      <Card.Body className="d-flex flex-column">
        <Card.Title className="fw-bold">{product.name}</Card.Title>
        <Card.Text className="text-muted mb-3 flex-grow-1">
          High-quality {product.name.toLowerCase()} for your daily needs.
        </Card.Text>
        <div className="d-flex justify-content-between align-items-center mt-auto">
          <span className="fs-5 fw-bold text-success">${product.price.toFixed(2)}</span>
          <Button variant="primary" onClick={() => addToCart(product)} className="d-flex align-items-center">
            <FaPlus className="me-2" /> Add
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;
