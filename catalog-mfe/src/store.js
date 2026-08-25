import { configureStore } from '@reduxjs/toolkit'
import { cartReducer, loadCart, saveCart } from 'shared'

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
  preloadedState: {
    cart: loadCart() ?? { items: [], totalItems: 0, totalPrice: 0 },
  },
})

store.subscribe(() => saveCart(store.getState().cart))
