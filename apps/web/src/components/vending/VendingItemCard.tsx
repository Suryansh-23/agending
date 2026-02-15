import * as React from "react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { useCart, type CartItem } from "@/components/cart/CartContext"
import { ItemPreview } from "@/components/vending/ItemPreview"

export function VendingItemCard(
  props: VendingItemCard.Props,
): React.JSX.Element {
  const { title, description, price, tag, accent, className, id, preview } = props
  const { addItem } = useCart()
  return (
    <div
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-xl border border-border/60 bg-card p-4 shadow-sm transition-transform duration-200 hover:-translate-y-1",
        className,
      )}
      draggable
      onDragStart={(event) => {
        event.dataTransfer.setData("text/plain", id)
        event.dataTransfer.effectAllowed = "copy"
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br opacity-70" style={{
        backgroundImage: `radial-gradient(circle at 20% 20%, ${accent}40, transparent 55%)`,
      }} />
      <div className="relative z-10 flex items-center justify-between">
        <Badge className="bg-secondary/60">{tag}</Badge>
        <span className="text-xs text-muted-foreground">{price} aUSD</span>
      </div>
      <div className="relative z-10 mt-4">
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
        <ItemPreview variant={preview} accent={accent} className="mt-3" />
      </div>
      <div className="relative z-10 mt-auto pt-6">
        <div className="relative h-2 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="absolute inset-y-0 left-0 rounded-full animate-glow"
            style={{ background: accent, width: "66%" }}
          />
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">
          Auto-refresh in 3 minutes
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Drag into cart</span>
          <button
            className="text-xs text-primary hover:text-primary/80"
            onClick={() =>
              addItem({
                id,
                title,
                price,
                currency: "aUSD",
                tag,
              })
            }
          >
            Quick add
          </button>
        </div>
      </div>
    </div>
  )
}

export declare namespace VendingItemCard {
  type Props = {
    id: string
    title: string
    description: string
    price: number
    tag: string
    accent: string
    preview: "code" | "signals" | "prompt" | "wallet"
    className?: string | undefined
  }
}
