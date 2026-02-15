"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CartIcon, WalletIcon } from "@/components/icons/AppIcons"
import { useCart } from "@/components/cart/CartContext"
import { getCatalogItem } from "@/lib/catalog"

export function AppBar(props: AppBar.Props): React.JSX.Element {
  const { cartCount, onCartClick, onWalletClick } = props
  const { addItem } = useCart()
  return (
    <div className="fixed bottom-6 left-1/2 z-40 w-[min(680px,92vw)] -translate-x-1/2 animate-pop">
      <div className="flex items-center justify-between gap-4 rounded-2xl border border-border/60 bg-background/80 px-5 py-3 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <Badge className="bg-secondary/70">Tempo Moderato</Badge>
          <span className="text-xs text-muted-foreground">Agent store live</span>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" className="gap-2" onClick={onWalletClick}>
            <WalletIcon /> Wallet
          </Button>
          <Button
            variant="secondary"
            size="sm"
            className="gap-2 active:scale-[0.98]"
            onClick={onCartClick}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault()
              const id = event.dataTransfer.getData("text/plain")
              const item = getCatalogItem(id)
              if (item) addItem(item)
              onCartClick()
            }}
          >
            <CartIcon className="animate-jiggle" /> Cart
            {cartCount > 0 ? (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] text-primary-foreground">
                {cartCount}
              </span>
            ) : null}
          </Button>
        </div>
      </div>
    </div>
  )
}

export declare namespace AppBar {
  type Props = {
    cartCount: number
    onCartClick: () => void
    onWalletClick: () => void
  }
}
