# Phase 10 — Minimal Admin

## Objective
Allow SKU creation/editing and order viewing.

## Endpoints
- POST /api/admin/sku
- PATCH /api/admin/sku/:id
- GET /api/admin/orders

## UI
- Simple table for SKUs
- Orders list (invoiceId, txHash, paidAt)

## Pseudocode
```
admin/sku create:
  validate input
  create SKU
  return SKU
```

## Owner
- Backend role
