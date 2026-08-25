import { useEffect, useState } from 'react'
import { getQueryParam, setQueryParam, removeQueryParam, getCookie, currencySymbol, CURRENCY_COOKIE, DEFAULT_CURRENCY } from 'shared'
import ProductList from './components/ProductList.jsx'
import ProductDetail from './components/ProductDetail.jsx'

const TOAST_DURATION = 1500

function initialProductId() {
  const raw = getQueryParam('productId')
  const parsed = Number(raw)
  return raw !== undefined && Number.isInteger(parsed) ? parsed : null
}

function App() {
  const [selectedProductId, setSelectedProductId] = useState(initialProductId)
  const [currency, setCurrency] = useState(getCookie(CURRENCY_COOKIE) ?? DEFAULT_CURRENCY)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    const handlePopState = () => setSelectedProductId(initialProductId())
    const handleCurrencyChange = (event) => setCurrency(event.detail)
    window.addEventListener('popstate', handlePopState)
    window.addEventListener('currency:changed', handleCurrencyChange)
    return () => {
      window.removeEventListener('popstate', handlePopState)
      window.removeEventListener('currency:changed', handleCurrencyChange)
    }
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), TOAST_DURATION)
    return () => clearTimeout(timer)
  }, [toast])

  const viewDetails = (productId) => {
    setSelectedProductId(productId)
    setQueryParam('productId', productId)
  }

  const backToList = () => {
    setSelectedProductId(null)
    removeQueryParam('productId')
  }

  return (
    <div className="mx-auto max-w-4xl">
      {toast && (
        <div className="mb-4 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm text-emerald-700">
          {toast}
        </div>
      )}

      {selectedProductId === null ? (
        <ProductList onViewDetails={viewDetails} currencySymbol={currencySymbol(currency)} onNotify={setToast} />
      ) : (
        <ProductDetail
          productId={selectedProductId}
          onBack={backToList}
          currencySymbol={currencySymbol(currency)}
          onNotify={setToast}
        />
      )}
    </div>
  )
}

export default App
