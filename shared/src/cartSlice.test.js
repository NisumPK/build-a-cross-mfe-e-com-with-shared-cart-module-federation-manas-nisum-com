import cartReducer, { addToCart, removeFromCart, incrementQty, decrementQty, clearCart } from './cartSlice.js'

const product = { id: 1, name: 'Wireless Headphones', price: 79.99, image: '🎧', description: 'desc' }
const otherProduct = { id: 2, name: 'Smart Watch', price: 129.99, image: '⌚', description: 'desc' }

describe('cartSlice', () => {
  it('returns the initial state', () => {
    const state = cartReducer(undefined, { type: '@@INIT' })
    expect(state).toEqual({ items: [], totalItems: 0, totalPrice: 0 })
  })

  it('adds a new product with quantity 1 and recalculates totals', () => {
    const state = cartReducer(undefined, addToCart(product))
    expect(state.items).toEqual([{ ...product, quantity: 1 }])
    expect(state.totalItems).toBe(1)
    expect(state.totalPrice).toBeCloseTo(79.99)
  })

  it('increments quantity when adding the same product again', () => {
    let state = cartReducer(undefined, addToCart(product))
    state = cartReducer(state, addToCart(product))
    expect(state.items).toHaveLength(1)
    expect(state.items[0].quantity).toBe(2)
    expect(state.totalItems).toBe(2)
    expect(state.totalPrice).toBeCloseTo(159.98)
  })

  it('tracks multiple distinct products independently', () => {
    let state = cartReducer(undefined, addToCart(product))
    state = cartReducer(state, addToCart(otherProduct))
    expect(state.items).toHaveLength(2)
    expect(state.totalItems).toBe(2)
    expect(state.totalPrice).toBeCloseTo(209.98)
  })

  it('increments and decrements quantity', () => {
    let state = cartReducer(undefined, addToCart(product))
    state = cartReducer(state, incrementQty(product.id))
    expect(state.items[0].quantity).toBe(2)

    state = cartReducer(state, decrementQty(product.id))
    expect(state.items[0].quantity).toBe(1)
  })

  it('removes the item once quantity is decremented to zero', () => {
    let state = cartReducer(undefined, addToCart(product))
    state = cartReducer(state, decrementQty(product.id))
    expect(state.items).toHaveLength(0)
    expect(state.totalItems).toBe(0)
    expect(state.totalPrice).toBe(0)
  })

  it('removes a product entirely via removeFromCart', () => {
    let state = cartReducer(undefined, addToCart(product))
    state = cartReducer(state, addToCart(otherProduct))
    state = cartReducer(state, removeFromCart(product.id))
    expect(state.items).toEqual([{ ...otherProduct, quantity: 1 }])
    expect(state.totalItems).toBe(1)
    expect(state.totalPrice).toBeCloseTo(129.99)
  })

  it('clears the entire cart', () => {
    let state = cartReducer(undefined, addToCart(product))
    state = cartReducer(state, addToCart(otherProduct))
    state = cartReducer(state, clearCart())
    expect(state).toEqual({ items: [], totalItems: 0, totalPrice: 0 })
  })
})
