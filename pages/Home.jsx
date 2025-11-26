import React from 'react'
import { Link } from 'react-router-dom'

const sample = [
  { id: 1, title: 'Livre recette 1', price: '12.00' },
  { id: 2, title: 'Livre recette 2', price: '15.00' },
  { id: 3, title: 'Livre recette 3', price: '9.00' },
]

export default function Home(){
  return (
    <div>
      <section className="hero">
        <h1>Bienvenue sur LivresGourmands</h1>
        <p>Des livres de cuisine pour tous les goûts.</p>
        <Link className="btn" to="/products">Voir les produits</Link>
      </section>

      <section className="products-grid">
        {sample.map(p => (
          <article key={p.id} className="card">
            <div className="thumb" aria-hidden>Image</div>
            <h3>{p.title}</h3>
            <p className="price">{p.price}€</p>
            <div className="card-actions">
              <button onClick={() => {
                const cart = JSON.parse(localStorage.getItem('cart') || '[]')
                cart.push(p)
                localStorage.setItem('cart', JSON.stringify(cart))
                alert(`${p.title} ajouté au panier`)
              }}>Ajouter</button>
              <Link to="/cart" className="small">Voir panier</Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}