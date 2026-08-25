import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { cartReducer } from 'shared'
import ProductList from './ProductList.jsx'
import products from '../data/products.json'

function renderWithStore(ui) {
  const store = configureStore({ reducer: { cart: cartReducer } })
  return { store, ...render(<Provider store={store}>{ui}</Provider>) }
}

describe('ProductList (Catalog)', () => {
  it('renders every product with a name and an Add to Cart button', () => {
    renderWithStore(<ProductList onViewDetails={() => {}} currencySymbol="$" onNotify={() => {}} />)

    products.forEach((product) => {
      expect(screen.getByText(product.name)).toBeInTheDocument()
    })
    expect(screen.getAllByRole('button', { name: 'Add to Cart' })).toHaveLength(products.length)
  })

  it('dispatches the shared addToCart Redux action and fires the cart:item-added custom event', async () => {
    const user = userEvent.setup()
    const notify = jest.fn()
    const eventHandler = jest.fn()
    window.addEventListener('cart:item-added', eventHandler)

    const { store } = renderWithStore(
      <ProductList onViewDetails={() => {}} currencySymbol="$" onNotify={notify} />,
    )

    const [firstProduct] = products
    const card = screen.getByText(firstProduct.name).closest('div')
    await user.click(within(card).getByRole('button', { name: 'Add to Cart' }))

    expect(store.getState().cart.items).toEqual([{ ...firstProduct, quantity: 1 }])
    expect(store.getState().cart.totalItems).toBe(1)

    expect(eventHandler).toHaveBeenCalledTimes(1)
    expect(eventHandler.mock.calls[0][0].detail).toEqual(firstProduct)

    expect(notify).toHaveBeenCalledWith(`Added "${firstProduct.name}" to cart`)

    window.removeEventListener('cart:item-added', eventHandler)
  })

  it('renders a Recently Viewed section when sessionStorage has entries', () => {
    sessionStorage.setItem('recentlyViewedProducts', JSON.stringify([products[1]]))

    renderWithStore(<ProductList onViewDetails={() => {}} currencySymbol="$" onNotify={() => {}} />)

    expect(screen.getByText('Recently Viewed')).toBeInTheDocument()
    sessionStorage.clear()
  })

  it('omits the Recently Viewed section when sessionStorage is empty', () => {
    sessionStorage.clear()
    renderWithStore(<ProductList onViewDetails={() => {}} currencySymbol="$" onNotify={() => {}} />)
    expect(screen.queryByText('Recently Viewed')).not.toBeInTheDocument()
  })
})
