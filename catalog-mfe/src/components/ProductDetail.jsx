import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import products from '../data/products.json'
import { dispatchAddToCart } from '../addToCart.js'
import { addRecentlyViewed } from '../recentlyViewed.js'

function ProductDetail({ productId, onBack, currencySymbol, onNotify }) {
  const dispatch = useDispatch()
  const product = products.find((item) => item.id === productId)

  useEffect(() => {
    if (!product) return
    addRecentlyViewed(product)
  }, [product])

  if (!product) {
    return (
      <div>
        <button type="button" onClick={onBack} className="text-sm text-slate-500 hover:underline">
          ← Back to catalog
        </button>
        <p className="mt-4 text-slate-500">Product not found.</p>
      </div>
    )
  }

  return (
    <div>
      <button type="button" onClick={onBack} className="text-sm text-slate-500 hover:underline">
        ← Back to catalog
      </button>

      <div className="mt-4 flex flex-col gap-6 rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:flex-row">
        <div className="flex h-48 w-full items-center justify-center rounded-md bg-slate-100 text-8xl sm:w-48">
          {product.image}
        </div>
        <div className="flex flex-1 flex-col">
          <h1 className="text-2xl font-semibold text-slate-900">{product.name}</h1>
          <p className="mt-1 text-lg font-medium text-slate-500">
            {currencySymbol}
            {product.price.toFixed(2)}
          </p>
          <p className="mt-4 text-slate-600">{product.description}</p>
          <button
            type="button"
            onClick={() => {
              dispatchAddToCart(dispatch, product)
              onNotify(`Added "${product.name}" to cart`)
            }}
            className="mt-6 self-start rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
