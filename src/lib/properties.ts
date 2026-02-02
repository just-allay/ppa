export type Property = {
  id: string
  title: string
  priceTHB: number
  areaSqm: number
}

export const properties: Property[] = [
  { id: 'p1', title: 'Кондо у моря (Пхукет)', priceTHB: 3250000, areaSqm: 38 },
  { id: 'p2', title: 'Апартаменты в центре (Бангкок)', priceTHB: 4890000, areaSqm: 52 },
  { id: 'p3', title: 'Вилла с бассейном (Самуи)', priceTHB: 12900000, areaSqm: 180 },
  { id: 'p4', title: 'Студия рядом с метро', priceTHB: 2190000, areaSqm: 28 },
  { id: 'p5', title: 'Таунхаус в тихом районе', priceTHB: 5990000, areaSqm: 110 },
  { id: 'p6', title: 'Лофт с панорамой', priceTHB: 7450000, areaSqm: 64 },
  { id: 'p7', title: 'Дом у озера', priceTHB: 8900000, areaSqm: 140 },
  { id: 'p8', title: 'Пентхаус с террасой', priceTHB: 17900000, areaSqm: 155 },
]
