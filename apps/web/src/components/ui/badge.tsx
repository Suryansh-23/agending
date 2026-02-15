import * as React from "react"
import { cn } from "@/lib/utils"

export function Badge(props: Badge.Props): React.JSX.Element {
  const { className, ...rest } = props
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border/60 bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground",
        className,
      )}
      {...rest}
    />
  )
}

export declare namespace Badge {
  type Props = React.HTMLAttributes<HTMLSpanElement>
}
