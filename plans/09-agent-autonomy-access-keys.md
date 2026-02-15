# Phase 9 — Access Keys + Store Credit

## Objective
Enable bounded refunds/credits via Access Keys and tx firewall.

## Flow
1) Owner provisions Access Key for treasury address.
2) Backend stores key + authorization payload (encrypted).
3) Agent issues store credit with transferWithMemo.

## Credit memo
```
memo = keccak256("agending:credit:" + invoiceId)
```

## Tx firewall
- Only allow TIP-20 transferWithMemo
- Only allow approved token addresses
- Only allow `to` addresses tied to paid invoices

## Pseudocode
```
credit.issue(invoiceId, amount):
  assert invoice paid
  assert budget remaining
  build transferWithMemo(to=buyer, amount, memo)
  sign with Access Key
  send tx
```

## References
- Tempo Access Keys spec
