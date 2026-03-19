import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});

export const metadata: Metadata = {
  title: 'PulseTech - Real-Time Data Intelligence',
  description: 'Transform your data into actionable insights with PulseTech. Real-time monitoring, smart dashboards, and intelligent reporting for businesses, schools, and organizations.',
  keywords: ['data analytics', 'real-time monitoring', 'business intelligence', 'dashboards', 'reporting'],
}

export const viewport: Viewport = {
  themeColor: '#0a1628',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
