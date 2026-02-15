import { Button } from "@/components/ui/button"

export default function HomePage(): React.JSX.Element {
  return (
    <main className="min-h-screen px-6 py-10">
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-10 lg:flex-row">
        <div className="flex-1 rounded-[24px] bg-poppy-shell/70 p-6 shadow-pop">
          <div className="rounded-[20px] border border-foreground/10 bg-white/70 p-6">
            <h1 className="text-3xl font-semibold">agending</h1>
            <p className="mt-2 text-sm text-foreground/70">
              poppy vending machine storefront + chat
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={`slot-${i}`}
                  className="rounded-2xl border border-foreground/10 bg-white/80 p-4"
                >
                  <div className="h-20 rounded-xl bg-poppy-highlight" />
                  <div className="mt-3 h-3 w-3/4 rounded-full bg-foreground/10" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-1 rounded-[24px] bg-white/80 p-6 shadow-pop">
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl border border-foreground/10 bg-white p-4">
              <p className="text-sm text-foreground/70">assistant</p>
              <p className="mt-2 text-sm">
                Tell me what you want and I will bundle it for you.
              </p>
            </div>
            <div className="rounded-2xl border border-foreground/10 bg-white p-4">
              <p className="text-sm text-foreground/70">you</p>
              <p className="mt-2 text-sm">
                I want a code fragment + alpha report.
              </p>
            </div>
            <Button className="mt-2">Generate invoice</Button>
          </div>
        </div>
      </section>
    </main>
  )
}
