import { useState } from 'react'
import { getCookie, setCookie, CURRENCY_COOKIE, DEFAULT_CURRENCY } from 'shared'

function CurrencySelector() {
  const [currency, setCurrency] = useState(getCookie(CURRENCY_COOKIE) ?? DEFAULT_CURRENCY)

  const handleChange = (event) => {
    const value = event.target.value
    setCookie(CURRENCY_COOKIE, value)
    setCurrency(value)
    window.dispatchEvent(new CustomEvent('currency:changed', { detail: value }))
  }

  return (
    <select
      value={currency}
      onChange={handleChange}
      className="rounded-md border border-slate-300 bg-white px-2 py-1 text-sm text-slate-700"
    >
      <option value="USD">USD</option>
      <option value="EUR">EUR</option>
      <option value="GBP">GBP</option>
    </select>
  )
}

export default CurrencySelector
