import type { Product } from './types'

export type CartLine = {
  product: Product
  quantity: number
}

const CART_KEY = 'nordstate_cart_v1'

export function getCart(): CartLine[] {
  if (typeof window === 'undefined') return []

  try {
    const raw = window.localStorage.getItem(CART_KEY)
    if (!raw) return []
    return JSON.parse(raw) as CartLine[]
  } catch {
    return []
  }
}

export function saveCart(lines: CartLine[]) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(CART_KEY, JSON.stringify(lines))
  window.dispatchEvent(new Event('nordstate-cart-updated'))
}

export function addToCart(product: Product, quantity = 1) {
  const lines = getCart()
  const existing = lines.find((line) => line.product.id === product.id)

  if (existing) {
    existing.quantity += quantity
  } else {
    lines.push({ product, quantity })
  }

  saveCart(lines)
}

export function updateQuantity(productId: string, quantity: number) {
  const safeQty = Math.max(1, Number(quantity || 1))
  const lines = getCart().map((line) =>
    line.product.id === productId ? { ...line, quantity: safeQty } : line
  )
  saveCart(lines)
}

export function removeFromCart(productId: string) {
  saveCart(getCart().filter((line) => line.product.id !== productId))
}

export function clearCart() {
  saveCart([])
}

export function cartTotal(lines: CartLine[]) {
  return lines.reduce((sum, line) => sum + Number(line.product.price || 0) * line.quantity, 0)
}
