import React from 'react'
import ProductCard from './ProductCard'

const PRODUCTS = [
  { id: 'p1', title: 'Laptop', price: 1200 },
  { id: 'p2', title: 'Mouse', price: 25 },
  { id: 'p3', title: 'Keyboard', price: 45 },
]

export default function ProductList() {
  return (
    <section className="products">
      {PRODUCTS.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </section>
  )
}
