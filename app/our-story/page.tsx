import type { Metadata } from 'next'
import { About, BakeryPageFrame } from '@/components/bakery-homepage'

export const metadata: Metadata = {
  title: "Our Story | Tee's Warm Delights",
  description: 'Meet Tee’s Warm Delights, a bakery and baking studio built around homemade goodness and warm company in Springs, South Africa.',
}

export default function OurStoryPage() {
  return <BakeryPageFrame><About /></BakeryPageFrame>
}
