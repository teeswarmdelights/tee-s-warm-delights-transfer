import type { Metadata } from 'next'
import { BakeryPageFrame, Delights } from '@/components/bakery-homepage'

export const metadata: Metadata = {
  title: "Our Delights | Tee's Warm Delights",
  description: 'Explore homemade biscuits, muffins, queen cakes, scones, snowballs and sweet treats from Tee’s Warm Delights.',
}

export default function OurDelightsPage() {
  return <BakeryPageFrame><Delights /></BakeryPageFrame>
}
