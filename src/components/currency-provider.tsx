'use client'

import React from 'react'
import type { CurrencyCode } from '@/lib/currency'
import { DEFAULT_CURRENCY } from '@/lib/currency'
import { setCurrency as setCurrencyAction } from '@/app/actions/set-currency'

type CurrencyContextValue = {
  currency: CurrencyCode
  setCurrency: (nextCurrency: CurrencyCode) => void
}

const CurrencyContext = React.createContext<CurrencyContextValue | null>(null)

type CurrencyProviderProps = {
  initialCurrency?: CurrencyCode
  children: React.ReactNode
}

export function CurrencyProvider({ initialCurrency, children }: CurrencyProviderProps) {
  const [currency, setCurrencyState] = React.useState<CurrencyCode>(
    initialCurrency ?? DEFAULT_CURRENCY,
  )

  const setCurrency = React.useCallback((nextCurrency: CurrencyCode) => {
    setCurrencyState(nextCurrency)
    void setCurrencyAction(nextCurrency)
  }, [])

  const value = React.useMemo(() => ({ currency, setCurrency }), [currency, setCurrency])

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
}

export function useCurrency() {
  const ctx = React.useContext(CurrencyContext)
  if (!ctx) throw new Error('useCurrency must be used within CurrencyProvider')
  return ctx
}
