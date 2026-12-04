'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { formatRand, useCart } from '@/components/cart-provider'

export default function CartView() {
  const { items, subtotal, setQuantity, removeItem } = useCart()
  const [customerName, setCustomerName] = useState('')
  const message = useMemo(() => {
    const lines = items.map((item) => `- ${item.name} × ${item.quantity} – ${formatRand(item.price)} each (${formatRand(item.price * item.quantity)})`)
    return [
      "Hello Tee! I would like to place an order from Tee's Warm Delights.",
      '',
      `My Name: ${customerName.trim() || '[Customer Name]'}`,
      '',
      'My Order:',
      ...lines,
      '',
      `Order Total: ${formatRand(subtotal)}`,
      '',
      'Please confirm the availability and details of my order. Thank you!',
    ].join('\n')
  }, [customerName, items, subtotal])
  const checkoutHref = `https://wa.me/27678106965?text=${encodeURIComponent(message)}`

  return (
    <section className="cart-page section-pad">
      <div className="page-width">
        <Link className="cart-back-link" href="/catalogue"><ArrowLeft size={15} aria-hidden="true" /> Continue browsing</Link>
        <header className="cart-heading">
          <p className="eyebrow"><span /> YOUR ORDER</p>
          <h1>Your shopping <em>basket.</em></h1>
        </header>
        {items.length === 0 ? (
          <div className="cart-empty">
            <ShoppingBag size={28} strokeWidth={1.3} aria-hidden="true" />
            <h2>Your basket is waiting for something lovely.</h2>
            <p>Browse the catalogue or menu and add your favourites here.</p>
            <Link className="button button-dark" href="/catalogue">Browse the catalogue</Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-lines" aria-label="Items in your cart">
              {items.map((item) => (
                <article className="cart-line" key={item.id}>
                  <div className="cart-line-image">
                    <Image src={item.image} alt={item.imageAlt} fill unoptimized sizes="100px" />
                  </div>
                  <div className="cart-line-details">
                    <h2>{item.name}</h2>
                    <p>{formatRand(item.price)} each</p>
                    <div className="cart-line-controls">
                      <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
                        <button type="button" aria-label={`Decrease ${item.name} quantity`} onClick={() => setQuantity(item.id, item.quantity - 1)}><Minus size={14} /></button>
                        <span aria-live="polite">{item.quantity}</span>
                        <button type="button" aria-label={`Increase ${item.name} quantity`} onClick={() => setQuantity(item.id, item.quantity + 1)}><Plus size={14} /></button>
                      </div>
                      <button className="cart-remove" type="button" onClick={() => removeItem(item.id)}><Trash2 size={14} aria-hidden="true" /> Remove</button>
                    </div>
                  </div>
                  <strong className="cart-line-total">{formatRand(item.price * item.quantity)}</strong>
                </article>
              ))}
            </div>
            <aside className="cart-summary" aria-label="Order summary">
              <h2>Order summary</h2>
              <label htmlFor="customer-name">Your name</label>
              <input id="customer-name" name="customerName" autoComplete="name" value={customerName} onChange={(event) => setCustomerName(event.target.value)} placeholder="Enter your name" />
              <div className="cart-subtotal"><span>Subtotal</span><strong>{formatRand(subtotal)}</strong></div>
              <p className="cart-shipping-note">Collection, delivery and final availability are confirmed with Tee.</p>
              <a className={`button button-dark cart-checkout${customerName.trim() ? '' : ' is-disabled'}`} href={customerName.trim() ? checkoutHref : undefined} target="_blank" rel="noreferrer" aria-disabled={!customerName.trim()} onClick={(event) => { if (!customerName.trim()) { event.preventDefault(); document.getElementById('customer-name')?.focus() } }}>
                Checkout via WhatsApp
              </a>
            </aside>
          </div>
        )}
      </div>
    </section>
  )
}
