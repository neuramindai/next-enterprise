import type { Metadata } from "next"
import "@/styles/globals.css"
import { SessionProvider } from "@/components/providers/session-provider"

export const metadata: Metadata = {
  title: "CMG Pro Analytics Dashboard",
  description: "BigCommerce Analytics & AI Insights Dashboard",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  )
}
