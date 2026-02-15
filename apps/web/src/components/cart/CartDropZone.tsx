"use client"

import * as React from "react"
import { useCart } from "@/components/cart/CartContext"
import { getCatalogItem } from "@/lib/catalog"

export function CartDropZone(
  props: CartDropZone.Props,
): React.JSX.Element {
  const { onDropComplete } = props
  const { addItem } = useCart()
  const [isOver, setIsOver] = React.useState(false)

  return (
    <div
      className={
        isOver
          ? "rounded-xl border border-dashed border-primary/60 bg-primary/10 px-4 py-3 text-xs text-primary"
          : "rounded-xl border border-dashed border-border/60 bg-background/60 px-4 py-3 text-xs text-muted-foreground"
      }
      onDragOver={(event) => {
        event.preventDefault()
        setIsOver(true)
      }}
      onDragLeave={() => setIsOver(false)}
      onDrop={(event) => {
        event.preventDefault()
        setIsOver(false)
        const id = event.dataTransfer.getData("text/plain")
        const item = getCatalogItem(id)
        if (item) {
          addItem(item)
          onDropComplete()
        }
      }}
    >
      Drop items here to add to cart
    </div>
  )
}

export declare namespace CartDropZone {
  type Props = {
    onDropComplete: () => void
  }
}
