import * as React from "react"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export function ProductSlot(props: ProductSlot.Props): React.JSX.Element {
  const { title, price, tag, className } = props
  return (
    <Card
      className={cn(
        "flex flex-col gap-3 overflow-hidden rounded-lg border bg-card p-4 transition-colors hover:bg-muted/50",
        className,
      )}
    >
      <div className="aspect-square w-full rounded-md bg-muted/80" />
      <div className="space-y-1">
        <p className="font-medium leading-none">{title}</p>
        <p className="text-xs text-muted-foreground">{tag}</p>
      </div>
      <div className="mt-auto text-sm font-medium">{price}</div>
    </Card>
  )
}

export declare namespace ProductSlot {
  type Props = {
    title: string
    price: string
    tag: string
    className?: string | undefined
  }
}
