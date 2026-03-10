import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductPhotos from './pages/ProductPhotos';
import Cart from './pages/Cart';
import PaymentForm from './pages/PaymentForm';
import LoginSignUp from './pages/LoginSignUp';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';

function App() {
  return (
    <Router>
      <Header />
      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductPhotos />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<PaymentForm />} />
          <Route path="/login" element={<LoginSignUp />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
