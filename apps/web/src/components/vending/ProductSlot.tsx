import * as React from "react"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export function ProductSlot(props: ProductSlot.Props): React.JSX.Element {
  const { title, price, tag, className } = props
  return (
    <Card
      className={cn(
        "flex flex-col gap-3 rounded-[20px] bg-white/90 p-4",
        className,
      )}
    >
      <div className="h-20 rounded-2xl bg-poppy-highlight" />
      <div>
        <p className="text-sm font-semibold">{title}</p>
        <p className="text-xs text-foreground/60">{tag}</p>
      </div>
      <div className="mt-auto text-sm font-semibold">{price}</div>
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
