import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { LanguageProvider } from '@/components/section-pages/language-provider'
import { SupportChat } from '@/components/section-pages/support-chat'
import { basePath } from '@/lib/base-path'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Tickforge X',
  description: 'Tickforge X is a free market and strategy platform built for trading enthusiasts, with a free discussion community. It is not a trading platform.',
  generator: 'ONEBOAT',
  icons: {
    icon: [
      {
        url: `${basePath}/icon.png`,
        type: 'image/png',
      },
    ],
    apple: `${basePath}/icon.png`,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <LanguageProvider>
          {children}
          <SupportChat />
        </LanguageProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
