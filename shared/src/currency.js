export const CURRENCY_COOKIE = 'currency'
export const DEFAULT_CURRENCY = 'USD'

const SYMBOLS = {
  USD: '$',
  EUR: '€',
  GBP: '£',
}

export function currencySymbol(code) {
  return SYMBOLS[code] ?? SYMBOLS[DEFAULT_CURRENCY]
}
