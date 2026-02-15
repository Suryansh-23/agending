"use client"

import * as React from "react"

export type CartItem = {
  id: string
  title: string
  price: number
  currency: "aUSD"
  tag: string
}

export type CartLine = CartItem & {
  quantity: number
}

type CartContextValue = {
  items: CartLine[]
  addItem: (item: CartItem) => void
  removeItem: (id: string) => void
  clear: () => void
  total: number
  count: number
}

const CartContext = React.createContext<CartContextValue | null>(null)

const STORAGE_KEY = "agending-cart"

export function CartProvider(
  props: Readonly<{ children: React.ReactNode }>,
): React.JSX.Element {
  const { children } = props
  const [items, setItems] = React.useState<CartLine[]>([])

  React.useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored) as CartLine[]
        setItems(parsed)
      }
    } catch {
      return
    }
  }, [])

  React.useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      return
    }
  }, [items])

  const addItem = React.useCallback((item: CartItem) => {
    setItems((prev) => {
      const existing = prev.find((line) => line.id === item.id)
      if (existing) {
        return prev.map((line) =>
          line.id === item.id
            ? { ...line, quantity: line.quantity + 1 }
            : line,
        )
      }
      return [...prev, { ...item, quantity: 1 }]
    })
  }, [])

  const removeItem = React.useCallback((id: string) => {
    setItems((prev) => prev.filter((line) => line.id !== id))
  }, [])

  const clear = React.useCallback(() => {
    setItems([])
  }, [])

  const total = React.useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  )

  const count = React.useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  )

  const value = React.useMemo<CartContextValue>(
    () => ({ items, addItem, removeItem, clear, total, count }),
    [items, addItem, removeItem, clear, total, count],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const context = React.useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within CartProvider")
  }
  return context
}
