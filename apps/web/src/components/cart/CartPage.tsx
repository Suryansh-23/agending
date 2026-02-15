"use client"

import * as React from "react"
import { useCart } from "@/components/cart/CartContext"
import { CartDropZone } from "@/components/cart/CartDropZone"
import { Button } from "@/components/ui/button"

export function CartPage(props: CartPage.Props): React.JSX.Element | null {
  const { isOpen, onClose } = props
  const { items, removeItem, total, clear } = useCart()

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-30">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="absolute inset-x-0 bottom-0 mx-auto max-w-4xl rounded-t-3xl border border-border/60 bg-card/95 p-8 shadow-2xl backdrop-blur-xl animate-pop" onDragOver={(event) => event.preventDefault()}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Cart</h2>
            <p className="text-sm text-muted-foreground">Review your agent bundles.</p>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            {items.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border/60 bg-background/60 p-6 text-sm text-muted-foreground">
                Your cart is empty. Drag items here to start.
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-xl border border-border/60 bg-background/60 px-4 py-3 text-sm"
                >
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.quantity}x {item.price} aUSD
                    </p>
                  </div>
                  <button
                    className="text-xs text-muted-foreground hover:text-foreground"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))
            )}
          </div>
          <div className="space-y-4">
            <CartDropZone onDropComplete={() => {}} />
            <div className="rounded-2xl border border-border/60 bg-background/60 p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Total</span>
                <span className="font-medium">{total} aUSD</span>
              </div>
              <Button className="mt-4 w-full" size="sm">
                Generate invoice
              </Button>
              <Button className="mt-2 w-full" size="sm" variant="ghost" onClick={clear}>
                Clear cart
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export declare namespace CartPage {
  type Props = {
    isOpen: boolean
    onClose: () => void
  }
}
