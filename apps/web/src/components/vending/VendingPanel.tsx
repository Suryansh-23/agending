import * as React from "react"
import { Badge } from "@/components/ui/badge"
import { VendingItemCard } from "@/components/vending/VendingItemCard"
import { catalogItems } from "@/lib/catalog"

export function VendingPanel(): React.JSX.Element {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight">
            agending
          </h1>
          <p className="text-sm text-muted-foreground">
            Vending machine for premium agent bundles.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30">
            Tempo testnet
          </Badge>
          <Badge className="bg-muted/60">live inventory</Badge>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2" onDragOver={(event) => event.preventDefault()}>
        {catalogItems.map((sku) => (
          <div key={sku.id} className="animate-pop">
            <VendingItemCard {...sku} />
          </div>
        ))}
      </div>
    </div>
  )
}
