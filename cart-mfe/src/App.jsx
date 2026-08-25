import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  clearCart,
  removeFromCart,
  getQueryParam,
  setQueryParam,
  getCookie,
  currencySymbol,
  CURRENCY_COOKIE,
  DEFAULT_CURRENCY,
} from 'shared'
import CartItem from './components/CartItem.jsx'

const VALID_COUPON = 'SAVE10'
const DISCOUNT_RATE = 0.1
const TOAST_DURATION = 1500

function App() {
  const dispatch = useDispatch()
  const { items, totalItems, totalPrice } = useSelector((state) => state.cart)

  const [currency, setCurrency] = useState(getCookie(CURRENCY_COOKIE) ?? DEFAULT_CURRENCY)
  const [coupon, setCoupon] = useState(getQueryParam('coupon') ?? '')
  const [couponInput, setCouponInput] = useState(coupon)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    const handleCurrencyChange = (event) => setCurrency(event.detail)
    window.addEventListener('currency:changed', handleCurrencyChange)
    return () => window.removeEventListener('currency:changed', handleCurrencyChange)
  }, [])

  useEffect(() => {
    const handleItemAdded = (event) => setToast(`Added "${event.detail.name}" to cart`)
    window.addEventListener('cart:item-added', handleItemAdded)
    return () => window.removeEventListener('cart:item-added', handleItemAdded)
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), TOAST_DURATION)
    return () => clearTimeout(timer)
  }, [toast])

  const handleRemove = (item) => {
    dispatch(removeFromCart(item.id))
    setToast(`Removed "${item.name}" from cart`)
  }

  const isCouponValid = coupon.toUpperCase() === VALID_COUPON
  const discountedPrice = isCouponValid ? totalPrice * (1 - DISCOUNT_RATE) : totalPrice
  const symbol = currencySymbol(currency)

  const applyCoupon = (event) => {
    event.preventDefault()
    const value = couponInput.trim()
    setCoupon(value)
    setQueryParam('coupon', value)
  }

  return (
    <div className="mx-auto max-w-2xl">
      {toast && (
        <div className="mb-4 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm text-emerald-700">
          {toast}
        </div>
      )}

      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-slate-900">Cart</h1>
        {items.length > 0 && (
          <button
            type="button"
            onClick={() => dispatch(clearCart())}
            className="text-sm text-slate-500 hover:underline"
          >
            Clear Cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <p className="mt-6 text-slate-500">Your cart is empty.</p>
      ) : (
        <>
          <div className="mt-6 flex flex-col gap-3">
            {items.map((item) => (
              <CartItem key={item.id} item={item} currencySymbol={symbol} onRemove={handleRemove} />
            ))}
          </div>

          <form onSubmit={applyCoupon} className="mt-6 flex gap-2">
            <input
              type="text"
              value={couponInput}
              onChange={(event) => setCouponInput(event.target.value)}
              placeholder="Coupon code (try SAVE10)"
              className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Apply
            </button>
          </form>
          {coupon && (
            <p className={`mt-2 text-sm ${isCouponValid ? 'text-emerald-600' : 'text-red-600'}`}>
              {isCouponValid ? `Coupon ${coupon.toUpperCase()} applied: -10%` : `Coupon "${coupon}" is not valid`}
            </p>
          )}

          <div className="mt-4 flex items-center justify-between rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <span className="text-sm text-slate-500">
              {totalItems} item{totalItems === 1 ? '' : 's'}
            </span>
            <span className="text-lg font-semibold text-slate-900">
              {symbol}
              {discountedPrice.toFixed(2)}
            </span>
          </div>
        </>
      )}
    </div>
  )
}

export default App
