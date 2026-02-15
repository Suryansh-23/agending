import * as React from "react"
import { cn } from "@/lib/utils"

export function ItemPreview(props: ItemPreview.Props): React.JSX.Element {
  const { variant, accent, className } = props
  return (
    <div
      className={cn(
        "relative h-20 w-full overflow-hidden rounded-lg border border-border/60 bg-background/70",
        className,
      )}
    >
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, ${accent}40, transparent 55%)`,
        }}
      />
      {variant === "code" ? (
        <div className="absolute inset-0 flex flex-col gap-1 p-3 text-[10px]">
          <div className="h-2 w-16 rounded-full bg-muted/70 animate-shimmer" />
          <div className="h-2 w-24 rounded-full bg-muted/60" />
          <div className="h-2 w-12 rounded-full bg-muted/50" />
          <div className="h-2 w-20 rounded-full bg-muted/60" />
        </div>
      ) : null}
      {variant === "signals" ? (
        <div className="absolute inset-0 flex items-end gap-1 p-3">
          {[8, 14, 10, 18, 12].map((height, index) => (
            <div
              key={index}
              className="w-3 rounded-sm bg-muted/60 animate-glow"
              style={{ height: `${height}px`, background: accent }}
            />
          ))}
        </div>
      ) : null}
      {variant === "prompt" ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-10 w-10 rounded-full border border-border/60 bg-background/80 animate-float" />
          <div className="absolute h-6 w-16 rounded-full bg-muted/60" />
        </div>
      ) : null}
      {variant === "wallet" ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-12 w-16 rounded-lg border border-border/60 bg-background/80 shadow-sm" />
          <div className="absolute right-4 h-3 w-3 rounded-full bg-emerald-400 animate-glow" />
        </div>
      ) : null}
    </div>
  )
}

export declare namespace ItemPreview {
  type Props = {
    variant: "code" | "signals" | "prompt" | "wallet"
    accent: string
    className?: string | undefined
  }
}
