# Phase 11 — Demo + Ops

## Demo Script (90s)
1) Open catalog.
2) Ask for bundle in chat.
3) Generate invoice.
4) Pay gasless.
5) Watcher confirms.
6) Claim goods.

## Manual QA (no automated tests)
- Privy login + wallet creation
- Invoice generation + memo match
- Sponsored payment
- Event reconciliation
- Claim link TTL

## Env vars
- NEXT_PUBLIC_PRIVY_APP_ID
- NEXT_PUBLIC_TEMPO_RPC
- NEXT_PUBLIC_FEE_PAYER_URL
- TREASURY_ADDRESS
- TREASURY_PRIVATE_KEY (server/worker only)
- STORAGE_PATH or MINIO_* if used
- GEMINI_API_KEY
