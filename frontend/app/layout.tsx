import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Analytics from '@/components/Analytics'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'FirmBook - Real-time ERP for B2B Distributors',
  description: 'Real-time ERP built for B2B distributors who can\'t afford to wait for month-end reports. Your inventory and accounting, always in sync.',
  keywords: 'ERP, B2B, inventory management, accounting, real-time, distributors, warehouse management',
  openGraph: {
    title: 'FirmBook - Real-time ERP for B2B Distributors',
    description: 'Real-time ERP built for B2B distributors who can\'t afford to wait for month-end reports.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Analytics />
        {children}
      </body>
    </html>
  )
}

