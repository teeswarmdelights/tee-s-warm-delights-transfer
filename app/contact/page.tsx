import type { Metadata } from 'next'
import { BakeryPageFrame, Contact } from '@/components/bakery-homepage'

export const metadata: Metadata = {
  title: "Contact Tee's Warm Delights",
  description: 'Get in touch with Tee’s Warm Delights about orders, baking classes and homemade treats in Springs, South Africa.',
}

export default function ContactPage() {
  return <BakeryPageFrame><Contact /></BakeryPageFrame>
}
