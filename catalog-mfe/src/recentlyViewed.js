const STORAGE_KEY = 'recentlyViewedProducts'
const MAX_ITEMS = 4

export function addRecentlyViewed(product) {
  try {
    const existing = getRecentlyViewed().filter((item) => item.id !== product.id)
    const updated = [product, ...existing].slice(0, MAX_ITEMS)
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  } catch {
    // storage unavailable — ignore
  }
}

export function getRecentlyViewed() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}
