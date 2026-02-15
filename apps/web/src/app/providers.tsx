"use client"

import * as React from "react"
import { PrivyProvider } from "@privy-io/react-auth"
import { defineChain } from "viem"
import { CartProvider } from "@/components/cart/CartContext"

const alphaUsd = "0x20c0000000000000000000000000000000000001"

const tempo = defineChain({
  id: 42431,
  name: "Tempo Moderato",
  nativeCurrency: { name: "AlphaUSD", symbol: "aUSD", decimals: 6 },
  rpcUrls: {
    default: { http: ["https://rpc.moderato.tempo.xyz"] },
  },
  feeToken: alphaUsd,
})

export function Providers(
  props: Readonly<{ children: React.ReactNode }>,
): React.JSX.Element {
  const { children } = props
  return (
    <PrivyProvider
      appId={process.env.NEXT_PUBLIC_PRIVY_APP_ID ?? ""}
      config={{
        loginMethods: ["email", "sms", "wallet"],
        defaultChain: tempo,
        supportedChains: [tempo],
        appearance: {
          theme: "dark",
        },
        embeddedWallets: {
          ethereum: { createOnLogin: "all-users" },
          showWalletUIs: false,
        },
      }}
    >
      <CartProvider>{children}</CartProvider>
    </PrivyProvider>
  )
}
