import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { cartReducer } from 'shared'
import App from './App.jsx'

const headphones = { id: 1, name: 'Wireless Headphones', price: 79.99, image: '🎧', quantity: 2 }
const watch = { id: 2, name: 'Smart Watch', price: 129.99, image: '⌚', quantity: 1 }

function renderWithStore(preloadedItems = []) {
  const totalItems = preloadedItems.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = preloadedItems.reduce((sum, item) => sum + item.quantity * item.price, 0)
  const store = configureStore({
    reducer: { cart: cartReducer },
    preloadedState: { cart: { items: preloadedItems, totalItems, totalPrice } },
  })
  return { store, ...render(<Provider store={store}><App /></Provider>) }
}

describe('Cart', () => {
  beforeEach(() => {
    window.history.pushState(null, '', '/')
  })

  it('shows an empty-cart message when there are no items', () => {
    renderWithStore([])
    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument()
  })

  it('renders each item with name, price, quantity and line subtotal', () => {
    renderWithStore([headphones, watch]);

    expect(screen.getByText('Wireless Headphones')).toBeInTheDocument()
    expect(screen.getByText('$79.99 each')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.getByText('$159.98')).toBeInTheDocument()

    expect(screen.getByText('Smart Watch')).toBeInTheDocument()
    expect(screen.getByText('$129.99 each')).toBeInTheDocument()
  })

  it('derives total items and total price from the cart contents (never hardcoded)', () => {
    renderWithStore([headphones, watch])
    // 2 headphones + 1 watch = 3 items; 159.98 + 129.99 = 289.97
    expect(screen.getByText('3 items')).toBeInTheDocument()
    expect(screen.getByText('$289.97')).toBeInTheDocument()
  })

  it('increments and decrements quantity, recalculating totals', async () => {
    const user = userEvent.setup()
    const { store } = renderWithStore([headphones, { ...watch, quantity: 1 }])

    const [, watchIncrement] = screen.getAllByRole('button', { name: '+' })
    await user.click(watchIncrement)
    expect(store.getState().cart.items[1].quantity).toBe(2)
    // headphones subtotal 159.98 + watch subtotal 259.98 = 419.96
    expect(screen.getByText('$419.96')).toBeInTheDocument()

    const [, watchDecrement] = screen.getAllByRole('button', { name: '−' })
    await user.click(watchDecrement)
    expect(store.getState().cart.items[1].quantity).toBe(1)
  })

  it('removes an item and shows a confirmation toast', async () => {
    const user = userEvent.setup()
    const { store } = renderWithStore([headphones, watch])

    await user.click(screen.getAllByRole('button', { name: 'Remove' })[1])

    expect(store.getState().cart.items).toHaveLength(1)
    expect(store.getState().cart.items[0].id).toBe(headphones.id)
    expect(screen.getByText('Removed "Smart Watch" from cart')).toBeInTheDocument()
  })

  it('clears the entire cart', async () => {
    const user = userEvent.setup()
    const { store } = renderWithStore([headphones, watch])

    await user.click(screen.getByRole('button', { name: 'Clear Cart' }))

    expect(store.getState().cart.items).toEqual([])
    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument()
  })

  it('listens for the cart:item-added custom event dispatched by Catalog', () => {
    renderWithStore([])

    act(() => {
      window.dispatchEvent(new CustomEvent('cart:item-added', { detail: { name: 'Running Shoes' } }))
    })

    expect(screen.getByText('Added "Running Shoes" to cart')).toBeInTheDocument()
  })
})
