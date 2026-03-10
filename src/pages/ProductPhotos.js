import React, { useEffect, useState, useContext } from 'react';
import { Container, Row, Col, Carousel, Button, Spinner, Badge } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { FaArrowLeft, FaCartPlus } from 'react-icons/fa';

const ProductPhotos = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Product not found');
        return res.json();
      })
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="text-center py-5"><Spinner animation="border" /></div>;
  if (!product) return <Container className="py-5 text-center"><h2>Product not found</h2><Button onClick={() => navigate('/products')}>Back to Products</Button></Container>;

  // Simulate multiple photos based on the single image for demonstration
  const photos = [
    product.image,
    product.image + '&q=70', 
    product.image + '&q=60'
  ];

  return (
    <Container className="py-5">
      <Button variant="link" onClick={() => navigate(-1)} className="mb-4 text-decoration-none p-0">
        <FaArrowLeft className="me-2" /> Back
      </Button>
      <Row className="bg-body-tertiary p-4 rounded-4 shadow-sm">
        <Col md={6} className="mb-4 mb-md-0">
          <Carousel indicators={true} className="rounded overflow-hidden shadow-sm" style={{ maxHeight: '500px' }}>
            {photos.map((photo, index) => (
              <Carousel.Item key={index}>
                <img 
                  className="d-block w-100 object-fit-cover" 
                  src={photo} 
                  alt={`${product.name} view ${index + 1}`} 
                  style={{ height: '500px' }}
                />
              </Carousel.Item>
            ))}
          </Carousel>
        </Col>
        <Col md={6} className="d-flex flex-column justify-content-center px-md-5">
          <Badge bg="secondary" className="align-self-start mb-2 fs-6">{product.category}</Badge>
          <h1 className="fw-bold mb-3">{product.name}</h1>
          <p className="fs-3 fw-bold text-success mb-4">${product.price.toFixed(2)}</p>
          <p className="text-muted mb-4 lead">
            Discover the amazing quality of our {product.name.toLowerCase()}. 
            Carefully selected to ensure the highest standards for you and your family. 
            Perfect for your daily meals and special recipes.
          </p>
          <div className="d-grid gap-2 mt-auto">
            <Button variant="primary" size="lg" onClick={() => addToCart(product)} className="d-flex align-items-center justify-content-center py-3 fw-bold shadow-sm">
              <FaCartPlus className="me-2" /> Add to Cart
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ProductPhotos;
