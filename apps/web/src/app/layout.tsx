import type { Metadata } from "next"
import { DM_Sans, Fredoka } from "next/font/google"
import "./globals.css"

const fontSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
})

const fontDisplay = Fredoka({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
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
    <html lang="en">
      <body className={`${fontSans.variable} ${fontDisplay.variable} font-sans`}>
        {children}
      </body>
    </html>
  )
}
