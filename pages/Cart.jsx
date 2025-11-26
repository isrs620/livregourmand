// ...existing code...
import React, { useEffect, useState } from 'react'
import '../styles/App.css'
import '../styles/Cart.css'

export default function Cart(){
  const [cartItems, setCartItems] = useState([])

  // Charger et normaliser au montage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('cart') || '[]')
    const normalized = stored.map(it => ({ quantity: it.quantity || 1, ...it }))
    setCartItems(normalized)
  }, [])

  // Synchroniser avec localStorage à chaque changement
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems))
  }, [cartItems])

  const removeFromCart = (id) => {
    const updated = cartItems.filter(i => i.id !== id)
    setCartItems(updated)
  }

  const clearCart = () => {
    if (!window.confirm('Vider complètement le panier ?')) return
    setCartItems([])
    localStorage.removeItem('cart')
  }

  const changeQty = (id, delta) => {
    setCartItems(prev => prev.map(it => it.id === id ? { ...it, quantity: Math.max(1, (it.quantity || 1) + delta) } : it))
  }

  const subtotal = cartItems.reduce((s, it) => s + (Number(it.price || 0) * (it.quantity || 1)), 0)

  const handleCheckout = () => {
    if (cartItems.length === 0) return alert('Votre panier est vide.')
    // Ici appeler le backend pour créer la commande / rediriger vers paiement
    alert(`Passer à la commande — total: ${subtotal.toFixed(2)} €`)
  }

  return (
    <div className="cart">
      <h1>Panier</h1>
      {cartItems.length === 0 ? (
        <p className="muted">Votre panier est vide.</p>
      ) : (
        <div>
          <ul>
            {cartItems.map(item => (
              <li key={item.id}>
                <div className="cart-item">
                  <div>
                    <h3>{item.title}</h3>
                    <p className="muted">Prix: {item.price}€</p>
                    <div className="qty">
                      <button onClick={() => changeQty(item.id, -1)} aria-label="Diminuer quantité">-</button>
                      <span>{item.quantity || 1}</span>
                      <button onClick={() => changeQty(item.id, +1)} aria-label="Augmenter quantité">+</button>
                    </div>
                  </div>
                  <div>
                    <button onClick={() => removeFromCart(item.id)}>Supprimer</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="cart-actions">
            <div className="total">Total: <strong>{subtotal.toFixed(2)} €</strong></div>
            <div>
              <button className="btn-secondary" onClick={clearCart}>Vider le panier</button>
              <button className="btn-primary" onClick={handleCheckout}>Commander</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
// ...existing code...