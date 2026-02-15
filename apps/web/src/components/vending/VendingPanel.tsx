import * as React from "react"
import { Badge } from "@/components/ui/badge"
import { ProductSlot } from "@/components/vending/ProductSlot"

const sampleSkus = [
  { title: "Code Fragment", tag: "dev kit", price: "12 aUSD" },
  { title: "Alpha Report", tag: "insight", price: "18 aUSD" },
  { title: "Prompt Pack", tag: "creative", price: "9 aUSD" },
  { title: "Art Pack", tag: "visual", price: "14 aUSD" },
]

export function VendingPanel(): React.JSX.Element {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold font-display">agending</h1>
          <p className="text-sm text-foreground/70">
            poppy vending machine storefront
          </p>
        </div>
        <Badge>Tempo testnet</Badge>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {sampleSkus.map((sku) => (
          <ProductSlot key={sku.title} {...sku} />
        ))}
      </div>
    </div>
  )
}
