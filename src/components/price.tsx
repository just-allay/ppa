'use client'

import React from 'react'
import { formatMoney } from '@/lib/currency'
import { useCurrency } from '@/components/currency-provider'

type PriceProps = {
  amountTHB: number
}

export function Price({ amountTHB }: PriceProps) {
  const { currency } = useCurrency()
  return <>{formatMoney(amountTHB, currency)}</>
}
