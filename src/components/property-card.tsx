import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Price } from '@/components/price'

import type { Property } from '@/lib/properties'

type PropertyCardProps = {
  property: Property
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Card className="overflow-hidden">
      <div className="bg-muted text-muted-foreground flex aspect-[16/9] items-center justify-center text-sm">
        Фото
      </div>

      <CardHeader className="space-y-1">
        <CardTitle className="line-clamp-2 text-base">{property.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex items-baseline justify-between gap-4">
          <div className="text-muted-foreground text-sm">Цена</div>
          <div className="text-base font-semibold">
            <Price amountTHB={property.priceTHB} />
          </div>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <div className="text-muted-foreground text-sm">Площадь</div>
          <div className="text-sm font-medium">{property.areaSqm} м²</div>
        </div>
      </CardContent>
    </Card>
  )
}
