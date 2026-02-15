import * as React from "react"
import { cn } from "@/lib/utils"

export function SparkIcon(): React.JSX.Element {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 animate-float"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3l1.2 3.5L17 8l-3.8 1.5L12 13l-1.2-3.5L7 8l3.8-1.5L12 3z" />
      <path d="M19 13l.7 2L22 16l-2.3 1-.7 2-.7-2L16 16l2.3-1 .7-2z" />
      <path d="M5 13l.7 2L8 16l-2.3 1-.7 2-.7-2L2 16l2.3-1 .7-2z" />
    </svg>
  )
}

export function CartIcon(props: CartIcon.Props): React.JSX.Element {
  const { className } = props
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-5 w-5", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="9" cy="20" r="1.5" />
      <circle cx="18" cy="20" r="1.5" />
      <path d="M2.5 4h2.5l2.1 10.2a2 2 0 002 1.6h7.6a2 2 0 002-1.5l1.7-6.8H6.2" />
    </svg>
  )
}

export function WalletIcon(): React.JSX.Element {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 animate-float"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <path d="M17 10h4v4h-4a2 2 0 010-4z" />
    </svg>
  )
}

export function BoltIcon(): React.JSX.Element {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 animate-jiggle"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
    </svg>
  )
}

export declare namespace CartIcon {
  type Props = {
    className?: string | undefined
  }
}
