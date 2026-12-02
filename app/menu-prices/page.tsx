import type { Metadata } from 'next'
import { BakeryPageFrame, MenuPrices } from '@/components/bakery-homepage'

export const metadata: Metadata = {
  title: "Menu & Prices | Tee's Warm Delights",
  description: 'Browse the 2026 menu and prices for homemade biscuits, muffins, queen cakes, scones and snowballs.',
}

export default function MenuPricesPage() {
  return <BakeryPageFrame><MenuPrices /></BakeryPageFrame>
}
