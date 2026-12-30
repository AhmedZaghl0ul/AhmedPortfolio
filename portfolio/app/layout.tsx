import type React from "react"
import type { Metadata, Viewport } from "next"
import { Sora, DM_Sans, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["400", "500", "600", "700", "800"],
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500"],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
})

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#020617",
}

export const metadata: Metadata = {
  metadataBase: new URL("https://zaghl0ul.me"),
  title: "Ahmed Alaa | AI Engineer",
  description:
    "Portfolio of Ahmed Alaa, an AI Engineer and Teaching Assistant specializing in Deep Learning, Computer Vision, and Data Analysis.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Ahmed Alaa | AI Engineer",
    description:
      "Portfolio of Ahmed Alaa, an AI Engineer and Teaching Assistant specializing in Deep Learning, Computer Vision, and Data Analysis.",
    url: "https://zaghl0ul.me",
    siteName: "Ahmed Alaa Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahmed Alaa | AI Engineer",
    description:
      "Portfolio of Ahmed Alaa, an AI Engineer and Teaching Assistant specializing in Deep Learning, Computer Vision, and Data Analysis.",
    creator: "@AhmedAlaa839958",
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${sora.variable} ${dmSans.variable} ${jetbrainsMono.variable} font-body bg-slate-950 text-slate-200 antialiased selection:bg-teal-300 selection:text-teal-900`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
