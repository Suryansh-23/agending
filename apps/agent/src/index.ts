import express from "express"

const app = express()
app.use(express.json())

type AgentEvent = {
  ts: string
  type: "info" | "tool" | "error"
  message: string
  payload?: unknown
}

const subscribers = new Set<express.Response>()

function publish(event: AgentEvent): void {
  const data = `data: ${JSON.stringify(event)}\n\n`
  for (const res of subscribers) res.write(data)
}

app.get("/agent/events", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream")
  res.setHeader("Cache-Control", "no-cache")
  res.setHeader("Connection", "keep-alive")
  res.write("retry: 1000\n\n")
  subscribers.add(res)
  publish({ ts: new Date().toISOString(), type: "info", message: "subscribed" })

  req.on("close", () => {
    subscribers.delete(res)
  })
})

app.post("/agent/chat", (req, res) => {
  const { sessionId, message } = req.body as {
    sessionId?: string
    message?: string
  }
  publish({
    ts: new Date().toISOString(),
    type: "info",
    message: "chat received",
    payload: { sessionId, message },
  })
  res.json({ ok: true })
})

const port = Number(process.env.AGENT_PORT ?? 8788)
app.listen(port, () => {
  publish({
    ts: new Date().toISOString(),
    type: "info",
    message: `agent service listening on ${port}`,
  })
})
