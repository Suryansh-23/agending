import * as React from "react"
import { cn } from "@/lib/utils"

export function VendingShell(props: VendingShell.Props): React.JSX.Element {
  const { className, children } = props
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[28px] border border-border/50 bg-background/60 p-6 shadow-2xl backdrop-blur-xl",
        "before:pointer-events-none before:absolute before:inset-0 before:bg-grid before:opacity-30",
        "after:pointer-events-none after:absolute after:-left-32 after:top-12 after:h-40 after:w-64 after:rotate-6 after:rounded-full after:bg-foreground/10 after:blur-3xl",
        className,
      )}
    >
      <div className="relative z-10">
        <div className="mb-4 flex items-center justify-between text-xs text-muted-foreground">
          <span className="uppercase tracking-[0.2em]">agending machine</span>
          <span className="rounded-full border border-border/60 px-2 py-0.5">v1.0</span>
        </div>
        {children}
      </div>
    </div>
  )
}

export declare namespace VendingShell {
  type Props = {
    className?: string | undefined
    children: React.ReactNode
  }
}
