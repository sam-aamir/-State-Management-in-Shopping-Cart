import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [], // { id, title, price, quantity }
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const item = action.payload
      const existing = state.items.find(i => i.id === item.id)
      if (existing) {
        existing.quantity += item.quantity ?? 1
      } else {
        state.items.push({ ...item, quantity: item.quantity ?? 1 })
      }
    },
    removeItem: (state, action) => {
      const id = action.payload
      state.items = state.items.filter(i => i.id !== id)
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload
      const existing = state.items.find(i => i.id === id)
      if (existing) {
        existing.quantity = Math.max(0, Number(quantity))
      }
      // remove zero quantity items
      state.items = state.items.filter(i => i.quantity > 0)
    },
    clearCart: state => {
      state.items = []
    },
  },
})

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions
export default cartSlice.reducer
