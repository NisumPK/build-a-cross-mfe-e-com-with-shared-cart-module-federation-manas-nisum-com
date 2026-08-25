import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  totalItems: 0,
  totalPrice: 0,
}

function recalcTotals(state) {
  state.totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0)
  state.totalPrice = state.items.reduce((sum, item) => sum + item.quantity * item.price, 0)
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const product = action.payload
      const existing = state.items.find((item) => item.id === product.id)
      if (existing) {
        existing.quantity += 1
      } else {
        state.items.push({ ...product, quantity: 1 })
      }
      recalcTotals(state)
    },
    removeFromCart(state, action) {
      const productId = action.payload
      state.items = state.items.filter((item) => item.id !== productId)
      recalcTotals(state)
    },
    incrementQty(state, action) {
      const productId = action.payload
      const item = state.items.find((item) => item.id === productId)
      if (item) item.quantity += 1
      recalcTotals(state)
    },
    decrementQty(state, action) {
      const productId = action.payload
      const item = state.items.find((item) => item.id === productId)
      if (item) item.quantity -= 1
      state.items = state.items.filter((item) => item.quantity > 0)
      recalcTotals(state)
    },
    clearCart(state) {
      state.items = []
      state.totalItems = 0
      state.totalPrice = 0
    },
  },
})

export const { addToCart, removeFromCart, incrementQty, decrementQty, clearCart } = cartSlice.actions
export default cartSlice.reducer
