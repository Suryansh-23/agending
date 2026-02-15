import * as React from "react"
import { cn } from "@/lib/utils"

export function VendingShell(props: VendingShell.Props): React.JSX.Element {
  const { className, children } = props
  return (
    <div
      className={cn(
        "relative rounded-[32px] bg-poppy-shell/80 p-6 shadow-pop",
        "before:absolute before:inset-4 before:rounded-[26px] before:bg-white/70",
        "before:shadow-[inset_0_0_30px_rgba(255,255,255,0.6)]",
        className,
      )}
    >
      <div className="relative z-10">{children}</div>
    </div>
  )
}

export declare namespace VendingShell {
  type Props = {
    className?: string | undefined
    children: React.ReactNode
  }
}
