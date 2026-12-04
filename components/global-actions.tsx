'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ShoppingBag } from 'lucide-react'
import { useCart } from '@/components/cart-provider'

export function CartLink({ className = '' }: { className?: string }) {
  const { count } = useCart()
  return (
    <Link className={`cart-nav-link ${className}`} href="/cart" aria-label={`Shopping cart, ${count} items`}>
      <ShoppingBag size={16} strokeWidth={1.7} aria-hidden="true" />
      <span>Cart</span>
      <span className="cart-count" aria-live="polite">{count}</span>
    </Link>
  )
}

export function MobileWhatsAppLink() {
  return (
    <a className="mobile-whatsapp-link" href="https://wa.me/27678106965" target="_blank" rel="noreferrer" aria-label="Ask Tee About This on WhatsApp" title="Ask Tee About This">
      <Image src="https://thesvg.org/icons/whatsapp/default.svg" alt="" width={18} height={18} unoptimized aria-hidden="true" />
    </a>
  )
}

export function FloatingWhatsApp() {
  return (
    <a className="whatsapp-float" href="https://wa.me/27678106965" target="_blank" rel="noreferrer" aria-label="Ask Tee about this on WhatsApp">
      <Image src="https://thesvg.org/icons/whatsapp/default.svg" alt="" width={20} height={20} unoptimized aria-hidden="true" />
      <span>Ask Tee About This</span>
    </a>
  )
}
