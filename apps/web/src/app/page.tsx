"use client"

import * as React from "react"
import { ChatPanel } from "@/components/chat/ChatPanel"
import { InvoiceDrawer } from "@/components/invoice/InvoiceDrawer"
import { VendingPanel } from "@/components/vending/VendingPanel"
import { VendingShell } from "@/components/vending/VendingShell"
import { AppBar } from "@/components/layout/AppBar"
import { CartPage } from "@/components/cart/CartPage"
import { useCart } from "@/components/cart/CartContext"
import { WalletDock } from "@/components/wallet/WalletDock"

export default function HomePage(): React.JSX.Element {
  const [showCart, setShowCart] = React.useState(false)
  const [isPopping, setIsPopping] = React.useState(false)
  const { count } = useCart()

  React.useEffect(() => {
    if (!isPopping) return
    const timeout = window.setTimeout(() => setIsPopping(false), 300)
    return () => window.clearTimeout(timeout)
  }, [isPopping])

  const handleCartClick = (): void => {
    setShowCart((prev) => !prev)
    setIsPopping(true)
  }

  return (
    <main className="relative min-h-screen px-6 pb-28 pt-12">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-background via-background to-black" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.2),_transparent_60%)]" />
      <section className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <VendingShell>
          <VendingPanel />
        </VendingShell>
        <ChatPanel />
      </section>
      <WalletDock />
      <CartPage isOpen={showCart} onClose={() => setShowCart(false)} />
      <InvoiceDrawer isOpen={false} />
      <AppBar
        cartCount={count}
        onCartClick={handleCartClick}
        onWalletClick={() => setShowCart(false)}
      />
      {isPopping ? (
        <div className="pointer-events-none fixed bottom-20 left-1/2 z-40 h-3 w-3 -translate-x-1/2 rounded-full bg-primary animate-burst" />
      ) : null}
    </main>
  )
}
