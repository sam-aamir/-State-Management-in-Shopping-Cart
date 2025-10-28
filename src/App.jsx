import React from 'react'
import ProductList from './components/ProductList'
import Cart from './components/Cart'

export default function App() {
  return (
    <div className="container">
      <header>
        <h1>My Shop</h1>
      </header>

      <main>
        <h2>Products</h2>
        <ProductList />

        <Cart />
      </main>
    </div>
  )
}
