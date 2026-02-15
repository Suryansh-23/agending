import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "agending",
  description: "Chat-first vending for digital goods",
}

export default function RootLayout(
  props: Readonly<{ children: React.ReactNode }>,
): React.JSX.Element {
  const { children } = props
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
