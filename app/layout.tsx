import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: "Tee's Warm Delights | Baked with Love in Springs",
  description:
    "Homemade biscuits, muffins, scones, baking classes and recipe eBooks from Tee's Warm Delights in Selcourt Estate, Springs, South Africa.",
  generator: 'v0.app',
  openGraph: {
    title: "Tee's Warm Delights | Baked with Love",
    description: 'Homemade treats, baking experiences and recipes in Springs, South Africa.',
    type: 'website',
    locale: 'en_ZA',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f4e7e5',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background" data-scroll-behavior="smooth">
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
