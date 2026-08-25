import { loadCart, saveCart } from './cartStorage.js'

const cartState = {
  items: [{ id: 1, name: 'Wireless Headphones', price: 79.99, image: '🎧', quantity: 2 }],
  totalItems: 2,
  totalPrice: 159.98,
}

describe('cartStorage (localStorage persistence)', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('returns undefined when nothing is stored', () => {
    expect(loadCart()).toBeUndefined()
  })

  it('saves and reloads cart state (survives a "refresh")', () => {
    saveCart(cartState)
    expect(loadCart()).toEqual(cartState)
  })

  it('removes the storage key when the cart becomes empty', () => {
    saveCart(cartState)
    saveCart({ items: [], totalItems: 0, totalPrice: 0 })
    expect(localStorage.getItem('cart')).toBeNull()
    expect(loadCart()).toBeUndefined()
  })

  it('ignores corrupted JSON instead of throwing', () => {
    localStorage.setItem('cart', 'not-json')
    expect(loadCart()).toBeUndefined()
  })

  it('ignores a payload without an items array', () => {
    localStorage.setItem('cart', JSON.stringify({ foo: 'bar' }))
    expect(loadCart()).toBeUndefined()
  })
})
