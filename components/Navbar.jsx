import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="brand"><Link to="/">LivresGourmands</Link></div>
      <nav className="navlinks">
        <Link to="/">Accueil</Link>
        <Link to="/products">Produits</Link>
        <Link to="/cart">Panier</Link>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  )
}