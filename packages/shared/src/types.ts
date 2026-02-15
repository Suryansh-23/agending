export type Currency = "AlphaUSD" | "BetaUSD"

export type Sku = {
  id: string
  title: string
  description: string
  tags: string[]
  basePrice: string
  currency: Currency
  assetKey: string
  previewKey: string
  isActive: boolean
  createdAt: Date
}

export type Invoice = {
  id: string
  buyerWallet: `0x${string}`
  payTo: `0x${string}`
  token: `0x${string}`
  amount: string
  memo: `0x${string}`
  status: "pending" | "paid" | "expired"
  expiresAt: Date
  createdAt: Date
}
