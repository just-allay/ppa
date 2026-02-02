import React from 'react'
import type { Metadata } from 'next'
import { cookies } from 'next/headers'
import './globals.css'
import { Header } from '@/components/header'
import { CurrencyProvider } from '@/components/currency-provider'
import { CURRENCY_COOKIE_NAME, readCurrencyCookie } from '@/lib/currency-cookie'

export const metadata: Metadata = {
  title: 'Недвижимость',
  description: 'Список объектов недвижимости',
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const cookieStore = await cookies()
  const initialCurrency = readCurrencyCookie(cookieStore.get(CURRENCY_COOKIE_NAME)?.value)

  return (
    <html lang="ru">
      <body>
        <CurrencyProvider initialCurrency={initialCurrency}>
          <div className="min-h-dvh">
            <Header />
            <main className="mx-auto w-full max-w-6xl px-4 py-6">{children}</main>
          </div>
        </CurrencyProvider>
      </body>
    </html>
  )
}
