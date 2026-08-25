import { addToCart as addToCartAction } from 'shared'

export function dispatchAddToCart(dispatch, product) {
  dispatch(addToCartAction(product))
  window.dispatchEvent(new CustomEvent('cart:item-added', { detail: product }))
}
