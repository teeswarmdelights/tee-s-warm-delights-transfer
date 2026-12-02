import type { Metadata } from 'next'
import { BakeryPageFrame, Classes } from '@/components/bakery-homepage'

export const metadata: Metadata = {
  title: "Baking Classes | Tee's Warm Delights",
  description: 'Learn new recipes and baking techniques in a warm, hands-on baking experience with Tee’s Warm Delights.',
}

export default function BakingClassesPage() {
  return <BakeryPageFrame><Classes /></BakeryPageFrame>
}
