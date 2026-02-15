import { ChatPanel } from "@/components/chat/ChatPanel"
import { InvoiceDrawer } from "@/components/invoice/InvoiceDrawer"
import { VendingPanel } from "@/components/vending/VendingPanel"
import { VendingShell } from "@/components/vending/VendingShell"

export default function HomePage(): React.JSX.Element {
  return (
    <main className="min-h-screen px-6 py-12">
      <section className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <VendingShell>
          <VendingPanel />
        </VendingShell>
        <ChatPanel />
      </section>
      <InvoiceDrawer isOpen />
    </main>
  )
}
