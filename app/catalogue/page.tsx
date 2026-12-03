import type { Metadata } from 'next'
import { BakeryPageFrame } from '@/components/bakery-homepage'
import { CatalogueShop } from '@/components/catalogue-shop'

export const metadata: Metadata = {
  title: "Product Catalogue | Tee's Warm Delights",
  description: 'Browse biscuits, scones, baked goods and digital recipe eBooks from Tee’s Warm Delights.',
}

export default function CataloguePage() {
  return <BakeryPageFrame><CatalogueShop /></BakeryPageFrame>
}
