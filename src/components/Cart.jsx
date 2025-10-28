import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeItem, updateQuantity, clearCart } from '../features/cart/cartSlice'

export default function Cart() {
  const items = useSelector(state => state.cart.items)
  const dispatch = useDispatch()

  const onRemove = id => dispatch(removeItem(id))
  const onQtyChange = (id, qty) => dispatch(updateQuantity({ id, quantity: qty }))

  if (!items.length) return (
    <section className="cart">
      <h2>Shopping Cart</h2>
      <p>Your cart is empty.</p>
    </section>
  )

  return (
    <section className="cart">
      <h2>Shopping Cart</h2>
      {items.map(i => (
        <div className="cart-row" key={i.id}>
          <div className="cart-left">{i.title} (${i.price})</div>
          <div className="cart-controls">
            <input type="number" min="0" value={i.quantity} onChange={e => onQtyChange(i.id, e.target.value)} />
            <button onClick={() => onRemove(i.id)}>Remove</button>
          </div>
        </div>
      ))}
      <div className="cart-actions">
        <button className="clear" onClick={() => dispatch(clearCart())}>Clear Cart</button>
      </div>
    </section>
  )
}
