import { useDispatch } from 'react-redux'
import { dispatchAddToCart } from '../addToCart.js'

function ProductCard({ product, onViewDetails, currencySymbol, onNotify }) {
  const dispatch = useDispatch()

  return (
    <div className="flex flex-col rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <button
        type="button"
        onClick={() => onViewDetails(product.id)}
        className="flex h-28 items-center justify-center rounded-md bg-slate-100 text-5xl"
      >
        {product.image}
      </button>
      <button
        type="button"
        onClick={() => onViewDetails(product.id)}
        className="mt-3 text-left text-sm font-semibold text-slate-900 hover:underline"
      >
        {product.name}
      </button>
      <p className="mt-1 text-sm font-medium text-slate-500">
        {currencySymbol}
        {product.price.toFixed(2)}
      </p>
      <button
        type="button"
        onClick={() => {
          dispatchAddToCart(dispatch, product)
          onNotify(`Added "${product.name}" to cart`)
        }}
        className="mt-3 rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-700"
      >
        Add to Cart
      </button>
    </div>
  )
}

export default ProductCard
