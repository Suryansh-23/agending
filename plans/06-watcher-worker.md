# Phase 6 — Watcher/Indexer

## Objective
Confirm onchain payments by watching TransferWithMemo events.

## Event signature
```
TransferWithMemo(address indexed from, address indexed to, uint256 amount, bytes32 indexed memo)
```

## Matching logic
- to == storeTreasury
- token == invoice.token
- memo == invoice.memo
- amount == invoice.amount

## Worker pseudocode
```
while true:
  logs = getLogs(TransferWithMemo, fromBlock)
  for log in logs:
    if matches invoice.memo + payTo + token + amount:
      mark invoice paid
      create order + entitlements
```

## Type references
```ts
type TransferWithMemoLog = {
  args: {
    from: `0x${string}`
    to: `0x${string}`
    amount: bigint
    memo: `0x${string}`
  }
  address: `0x${string}`
}
```

## Suggested libraries
- viem public client + getLogs
- Prisma client

## References
- tempo-apps explorer known-events parsing
- TIP-20 TransferWithMemo spec
