import type { CartItem } from "@/components/cart/CartContext"

export type CatalogItem = CartItem & {
  description: string
  accent: string
  preview: "code" | "signals" | "prompt" | "wallet"
}

export const catalogItems: CatalogItem[] = [
  {
    id: "sku-code-fragment",
    title: "Code Fragment",
    description: "Verified snippet with unit tests",
    tag: "dev kit",
    price: 12,
    currency: "aUSD",
    accent: "#6366f1",
    preview: "code",
  },
  {
    id: "sku-alpha-report",
    title: "Alpha Report",
    description: "Fresh on-chain signals",
    tag: "insight",
    price: 18,
    currency: "aUSD",
    accent: "#06b6d4",
    preview: "signals",
  },
  {
    id: "sku-prompt-pack",
    title: "Prompt Pack",
    description: "Agent-ready instructions",
    tag: "creative",
    price: 9,
    currency: "aUSD",
    accent: "#f97316",
    preview: "prompt",
  },
  {
    id: "sku-instant-wallet",
    title: "Instant Wallet",
    description: "Embedded wallet activation",
    tag: "wallet",
    price: 0,
    currency: "aUSD",
    accent: "#22c55e",
    preview: "wallet",
  },
]

export function getCatalogItem(id: string): CatalogItem | undefined {
  return catalogItems.find((item) => item.id === id)
}
