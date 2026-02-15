"use client"

import * as React from "react"
import { usePrivy } from "@privy-io/react-auth"
import { Button } from "@/components/ui/button"
import { WalletIcon } from "@/components/icons/AppIcons"

export function WalletDock(): React.JSX.Element {
  const { ready, authenticated, login, logout, user } = usePrivy()
  const address = user?.wallet?.address
  const shortAddress = address
    ? `${address.slice(0, 6)}...${address.slice(-4)}`
    : ""

  return (
    <div className="fixed right-6 top-6 z-40">
      {ready ? (
        <div className="rounded-2xl border border-border/60 bg-card/80 px-4 py-3 shadow-xl backdrop-blur-xl animate-pop">
          {authenticated ? (
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-primary/10 px-2 py-1 text-xs text-primary">
                embedded
              </span>
              <span className="text-xs text-muted-foreground">{shortAddress}</span>
              <Button size="sm" variant="ghost" onClick={logout}>
                Disconnect
              </Button>
            </div>
          ) : (
            <Button size="sm" onClick={login}>
              <WalletIcon /> Connect Wallet
            </Button>
          )}
        </div>
      ) : null}
    </div>
  )
}
