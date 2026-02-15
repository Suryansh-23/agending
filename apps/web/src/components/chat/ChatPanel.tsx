"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const messages = [
  {
    role: "assistant",
    text: "Tell me what you want and I will bundle it for you.",
  },
  {
    role: "user",
    text: "I want a code fragment + alpha report.",
  },
  {
    role: "assistant",
    text: "I can bundle those for 26 aUSD. Want an invoice?",
  },
]

export function ChatPanel(): React.JSX.Element {
  const [status, setStatus] = React.useState<
    "idle" | "connected" | "error"
  >("idle")

  React.useEffect(() => {
    const source = new EventSource("http://localhost:8788/agent/events")
    source.onopen = () => setStatus("connected")
    source.onerror = () => setStatus("error")
    return () => source.close()
  }, [])
  return (
    <Card className="flex h-full flex-col gap-4 p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold">Chat</p>
          <p className="text-xs text-foreground/60">manager agent</p>
        </div>
        <div
          className={
            status === "connected"
              ? "h-3 w-3 rounded-full bg-poppy-accent"
              : "h-3 w-3 rounded-full bg-foreground/30"
          }
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 overflow-y-auto">
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={
              message.role === "assistant"
                ? "self-start rounded-2xl bg-poppy-highlight/60 px-4 py-3 text-sm"
                : "self-end rounded-2xl bg-poppy-shell/60 px-4 py-3 text-sm"
            }
          >
            <p className="text-xs uppercase tracking-wide text-foreground/60">
              {message.role}
            </p>
            <p className="mt-1 text-sm">{message.text}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-3">
        <div className="rounded-2xl border border-foreground/10 bg-white/80 px-4 py-3 text-sm text-foreground/60">
          Ask for bundles, discounts, or store credit.
        </div>
        <Button>Generate invoice</Button>
      </div>
    </Card>
  )
}
