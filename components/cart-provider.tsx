'use client'

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type CartProduct = {
  id: string
  name: string
  price: number
  image: string
  imageAlt: string
}

export type CartLine = CartProduct & { quantity: number }

type CartContextValue = {
  items: CartLine[]
  count: number
  subtotal: number
  addItem: (product: CartProduct, quantity?: number) => void
  setQuantity: (id: string, quantity: number) => void
  removeItem: (id: string) => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([])
  const [restored, setRestored] = useState(false)

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem('tees-warm-delights-cart')
      if (saved) {
        const parsed: unknown = JSON.parse(saved)
        if (Array.isArray(parsed)) {
          const validItems = parsed.filter((item): item is CartLine =>
            item && typeof item.id === 'string' && typeof item.name === 'string' &&
            typeof item.image === 'string' && typeof item.imageAlt === 'string' &&
            Number.isFinite(item.price) && item.price >= 0 &&
            Number.isInteger(item.quantity) && item.quantity > 0,
          )
          setItems(validItems)
        }
      }
    } catch {
      setItems([])
    } finally {
      setRestored(true)
    }
  }, [])

  useEffect(() => {
    if (!restored) return
    try {
      window.sessionStorage.setItem('tees-warm-delights-cart', JSON.stringify(items))
    } catch {
      return
    }
  }, [items, restored])

  const value = useMemo<CartContextValue>(() => ({
    items,
    count: items.reduce((total, item) => total + item.quantity, 0),
    subtotal: items.reduce((total, item) => total + item.price * item.quantity, 0),
    addItem(product, quantity = 1) {
      setItems((current) => {
        const existing = current.find((item) => item.id === product.id)
        if (existing) {
          return current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item)
        }
        return [...current, { ...product, quantity }]
      })
    },
    setQuantity(id, quantity) {
      setItems((current) => quantity < 1 ? current.filter((item) => item.id !== id) : current.map((item) => item.id === id ? { ...item, quantity } : item))
    },
    removeItem(id) {
      setItems((current) => current.filter((item) => item.id !== id))
    },
  }), [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}

export function parseRand(price: string) {
  const value = price.replace(/[^0-9,.]/g, '')
  const comma = value.lastIndexOf(',')
  if (comma >= 0 && value.length - comma === 3) {
    return Number.parseFloat(`${value.slice(0, comma).replace(/[,.]/g, '')}.${value.slice(comma + 1)}`) || 0
  }
  return Number.parseFloat(value.replace(/,/g, '')) || 0
}

export function formatRand(amount: number) {
  return new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR', maximumFractionDigits: 2 }).format(amount)
}
