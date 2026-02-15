import * as React from "react"
import { cn } from "@/lib/utils"

export function Card(props: Card.Props): React.JSX.Element {
  const { className, ...rest } = props
  return (
    <div
      className={cn(
        "rounded-xl border border-border/60 bg-card text-card-foreground shadow-sm",
        className,
      )}
      {...rest}
    />
  )
}

export declare namespace Card {
  type Props = React.HTMLAttributes<HTMLDivElement>
}
