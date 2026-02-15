import * as React from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function InvoiceDrawer(props: InvoiceDrawer.Props): React.JSX.Element {
  const { isOpen } = props
  return (
    <div
      className={
        isOpen
          ? "fixed bottom-6 right-6 w-[320px]"
          : "fixed bottom-6 right-6 w-[320px] opacity-0 pointer-events-none"
      }
    >
      <Card className="rounded-[24px] p-5">
        <p className="text-sm font-semibold font-display">Invoice ready</p>
        <p className="mt-1 text-xs text-foreground/60">
          Code Fragment + Alpha Report bundle
        </p>
        <div className="mt-4 flex items-center justify-between text-sm">
          <span>Amount</span>
          <span className="font-semibold">26 aUSD</span>
        </div>
        <div className="mt-2 flex items-center justify-between text-sm">
          <span>Token</span>
          <span className="font-semibold">AlphaUSD</span>
        </div>
        <Button className="mt-4 w-full">Pay (gasless)</Button>
      </Card>
    </div>
  )
}

export declare namespace InvoiceDrawer {
  type Props = {
    isOpen: boolean
  }
}
