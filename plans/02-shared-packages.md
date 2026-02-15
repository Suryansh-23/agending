# Phase 2 — Shared Packages (types + memo + pricing)

## Objective
Centralize policies and types to prevent mismatch across web/worker.

## Package layout
```
packages/shared/
  src/types/
  src/memo/
  src/pricing/
  src/index.ts
```

## Type references
```ts
export type Currency = 'AlphaUSD' | 'BetaUSD'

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
  status: 'pending' | 'paid' | 'expired'
  expiresAt: Date
  createdAt: Date
}
```

## Memo helpers
```ts
import { keccak256, stringToHex } from 'viem'

export function memoFromInvoiceId(invoiceId: string): `0x${string}` {
  const raw = `agending:${invoiceId}`
  return keccak256(stringToHex(raw))
}

export function memoForCredit(invoiceId: string): `0x${string}` {
  const raw = `agending:credit:${invoiceId}`
  return keccak256(stringToHex(raw))
}
```

## Pricing clamps
```ts
export function clampPrice(base: number, proposed: number): number {
  const min = base * 0.8
  const max = base * 1.2
  return Math.min(max, Math.max(min, proposed))
}
```

## References
- TIP-20 memo spec (bytes32)
- SPEC memo recommendation: keccak256("agending:" + invoiceId)
