import type React from "react"
import type { Metadata } from "next"
import { JetBrains_Mono, Inter, Comic_Neue } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const comic_neue = Comic_Neue({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "700"]
});

export const metadata: Metadata = {
  title: "Keval Solanki - AI/ML Engineer",
  description:
    "Portfolio of Keval Solanki, AI/ML Engineer specializing in deep learning, computer vision, and neural networks.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${comic_neue.className} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  );
}
