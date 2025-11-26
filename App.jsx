import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Product from './pages/Product';  // ✔ correct
import Cart from './pages/Cart';
import './styles/App.css';

export default function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Product />} />   {/* ✔ correction */}
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </main>
        <footer className="footer">© LivresGourmands - 2025</footer>
      </div>
    </Router>
  );
}
