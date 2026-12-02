import type { Metadata } from 'next'
import { BakeryPageFrame, Recipes } from '@/components/bakery-homepage'

export const metadata: Metadata = {
  title: "Recipe eBooks | Tee's Warm Delights",
  description: 'Find baking inspiration and recipe eBooks from Tee’s Warm Delights.',
}

export default function RecipeEbooksPage() {
  return <BakeryPageFrame><Recipes /></BakeryPageFrame>
}
