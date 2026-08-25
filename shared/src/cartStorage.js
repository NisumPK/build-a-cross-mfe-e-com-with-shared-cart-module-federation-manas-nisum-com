const STORAGE_KEY = 'cart'

export function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return undefined
    const parsed = JSON.parse(raw)
    if (!parsed || !Array.isArray(parsed.items)) return undefined
    return parsed
  } catch {
    return undefined
  }
}

export function saveCart(cartState) {
  try {
    if (!cartState.items.length) {
      localStorage.removeItem(STORAGE_KEY)
      return
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cartState))
  } catch {
    // storage unavailable (e.g. private browsing) — ignore
  }
}
