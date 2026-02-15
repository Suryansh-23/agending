import * as React from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { WalletIcon } from "@/components/icons/AppIcons"

export function InvoiceDrawer(props: InvoiceDrawer.Props): React.JSX.Element {
  const { isOpen } = props
  return (
    <div
      className={cn(
        "fixed bottom-6 right-6 w-[320px] transition-all duration-300 ease-in-out",
        isOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 pointer-events-none",
      )}
    >
      <Card className="rounded-xl border p-5 shadow-xl">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">Invoice ready</p>
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
            PENDING
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Code Fragment + Alpha Report bundle
        </p>
        <div className="mt-4 space-y-2 border-t pt-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Amount</span>
            <span className="font-medium">26 aUSD</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Token</span>
            <span className="font-medium">AlphaUSD</span>
          </div>
        </div>
        <Button className="mt-4 w-full" size="sm">
          <WalletIcon /> Pay (gasless)
        </Button>
      </Card>
    </div>
  )
}

export declare namespace InvoiceDrawer {
  type Props = {
    isOpen: boolean
  }
}
