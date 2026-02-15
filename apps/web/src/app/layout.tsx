import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Providers } from "./providers"

const fontSans = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "agending",
  description: "Chat-first vending for digital goods",
}

export default function RootLayout(
  props: Readonly<{ children: React.ReactNode }>,
): React.JSX.Element {
  const { children } = props
  return (
    <html lang="en" className="dark">
      <body className={`${fontSans.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
