# Phase 7 — Fulfillment + Storage

## Objective
Deliver digital goods securely after payment confirmation.

## Storage options (v0)
1) Local filesystem (default)
   - Store files in `./data/goods/...`
   - Download via API: `/api/claim` returns short-lived token

2) MinIO (local S3-compatible)
   - Presigned URL support
   - Lets you keep future R2/S3 interface

3) SQLite BLOB
   - Simplest deployment, but large blobs can bloat DB

## Claim flow pseudocode
```
POST /api/claim { invoiceId }
  verify invoice == paid
  if entitlement not yet generated:
    generate signed URL or token
    store entitlement record
  return entitlement info
```

## TTL strategy
- Default: 10 minutes signed URL
- If token-based, enforce one-time use
