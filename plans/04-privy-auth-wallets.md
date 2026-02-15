# Phase 4 — Privy Auth + Embedded Wallets

## Objective
Enable buyer login with auto-created embedded wallets.

## Configuration
```tsx
"use client"

import { PrivyProvider } from "@privy-io/react-auth"

<PrivyProvider
  appId={process.env.NEXT_PUBLIC_PRIVY_APP_ID!}
  config={{
    loginMethods: ["email", "sms", "wallet"],
    embeddedWallets: {
      ethereum: { createOnLogin: "users-without-wallets" },
      showWalletUIs: false,
    },
  }}
>
  {children}
</PrivyProvider>
```

## Pitfalls
- Auto wallet creation only triggers with Privy modal login.
- Custom/whitelabel flows require manual `useCreateWallet()`.

## References
- privy-next-tempo/src/providers/PrivyProvider.tsx
- Privy auto creation docs
