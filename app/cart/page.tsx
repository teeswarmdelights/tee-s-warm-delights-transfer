import type { Metadata } from 'next'
import { BakeryPageFrame } from '@/components/bakery-homepage'
import CartView from '@/components/cart-view'

export const metadata: Metadata = {
  title: "Your Cart | Tee's Warm Delights",
  description: 'Review your Tee’s Warm Delights order and send it to Tee through WhatsApp.',
}

export default function CartPage() {
  return <BakeryPageFrame><CartView /></BakeryPageFrame>
}
