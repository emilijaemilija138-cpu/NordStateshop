import type { Product } from './types'

const FAVORITES_KEY = 'nordstate_favorites_v1'

export function getFavorites(): Product[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveFavorites(products: Product[]) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(products))
  window.dispatchEvent(new Event('nordstate-favorites-updated'))
}

export function toggleFavorite(product: Product) {
  const current = getFavorites()
  const exists = current.some((item) => item.id === product.id)
  if (exists) saveFavorites(current.filter((item) => item.id !== product.id))
  else saveFavorites([...current, product])
}

export function isFavorite(productId: string) {
  return getFavorites().some((item) => item.id === productId)
}
