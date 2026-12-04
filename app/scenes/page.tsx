import type { Metadata } from 'next'
import { BakeryPageFrame } from '@/components/bakery-homepage'
import ScenesGallery from '@/components/scenes-gallery'

export const metadata: Metadata = {
  title: "Scenes | Tee's Warm Delights",
  description: 'A photo gallery of homemade biscuits and baked creations from Tee’s Warm Delights.',
}

export default function ScenesPage() {
  return <BakeryPageFrame><ScenesGallery /></BakeryPageFrame>
}
