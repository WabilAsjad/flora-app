import type { Metadata } from 'next'
import { DM_Serif_Display, DM_Sans } from 'next/font/google'
import './globals.css'

const dmSerif = DM_Serif_Display({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['300', '400', '500'],
})

export const metadata: Metadata = {
  title: 'Flora — Your financial confidence coach',
  description: 'A warm, judgment-free AI coach helping young women take control of their money. Budgeting, saving, investing — including halal options.',
  openGraph: {
    title: 'Flora — Your financial confidence coach',
    description: 'A warm, judgment-free AI coach for your money.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${dmSerif.variable} ${dmSans.variable}`}>
      <body className="font-body bg-flora-mist text-flora-ink antialiased">
        {children}
      </body>
    </html>
  )
}
