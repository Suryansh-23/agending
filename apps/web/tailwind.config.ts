import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#FFF3EA",
        foreground: "#3A2E2A",
        poppy: {
          shell: "#F7A7A2",
          highlight: "#FFD8C5",
          accent: "#78C2C4",
        },
      },
      borderRadius: {
        lg: "14px",
        md: "10px",
        sm: "8px",
      },
      boxShadow: {
        pop: "0 12px 24px -12px rgba(58,46,42,0.35)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config
