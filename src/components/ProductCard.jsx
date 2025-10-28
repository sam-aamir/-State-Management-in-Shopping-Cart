import React from 'react'
import { useDispatch } from 'react-redux'
import { addItem } from '../features/cart/cartSlice'

export default function ProductCard({ product }) {
  const dispatch = useDispatch()

  const handleAdd = () => {
    dispatch(addItem({ id: product.id, title: product.title, price: product.price, quantity: 1 }))
  }

  return (
    <div className="product-card">
      <h3>{product.title}</h3>
      <p className="price">${product.price}</p>
      <button onClick={handleAdd}>Add to Cart</button>
    </div>
  )
}
