import type { Metadata } from 'next'
import { cookies } from 'next/headers'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/components/section-pages/language-provider'
import { SupportChat } from '@/components/section-pages/support-chat'
import { basePath } from '@/lib/base-path'
import type { MarketLanguage } from '@/lib/i18n/market'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

const LANGUAGE_COOKIE = 'tickforge-language'
const HTML_LANG: Record<MarketLanguage, string> = {
  zh_cn: 'zh-CN',
  zh_tw: 'zh-TW',
  en: 'en',
}

function normalizeLanguage(value: string | undefined): MarketLanguage {
  return value === 'zh_cn' || value === 'zh_tw' || value === 'en' ? value : 'en'
}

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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const cookieStore = await cookies()
  const initialLanguage = normalizeLanguage(cookieStore.get(LANGUAGE_COOKIE)?.value)

  return (
    <html lang={HTML_LANG[initialLanguage]} style={{ backgroundColor: '#080a0e' }}>
      <body className="bg-[#080a0e] font-sans text-white antialiased">
        <LanguageProvider initialLanguage={initialLanguage}>
          {children}
          <SupportChat />
        </LanguageProvider>
      </body>
    </html>
  )
}
