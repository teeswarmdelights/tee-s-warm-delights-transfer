'use client'

import Image from 'next/image'
import { useCart, parseRand } from '@/components/cart-provider'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Home } from 'lucide-react'
import type { CatalogueProduct } from '@/lib/catalogue-products'
import { getProductWhatsAppUrl } from '@/lib/catalogue-products'

export function CatalogueProductDetail({ product }: { product: CatalogueProduct }) {
  const { addItem } = useCart()
  const meta = product.quantity ?? (product.recipeCount ? `${product.recipeCount} recipes` : undefined)

  return (
    <section className="catalogue-detail-page">
      <div className="catalogue-width">
        <nav className="catalogue-detail-nav" aria-label="Breadcrumb">
          <Link href="/catalogue"><ArrowLeft aria-hidden="true" /> Back to catalogue</Link>
          <Link href="/"><Home aria-hidden="true" /> Homepage</Link>
        </nav>
        <article className="catalogue-detail">
          <div className="catalogue-detail-image">
            <Image src={product.image} alt={product.imageAlt} fill unoptimized sizes="(max-width: 760px) 100vw, 52vw" priority />
            {product.digital && <span className="catalogue-format-tag">DIGITAL RECIPE</span>}
          </div>
          <div className="catalogue-detail-copy">
            <p className="catalogue-eyebrow">TEE&apos;S WARM DELIGHTS · {product.digital ? 'RECIPE EBOOK' : 'BAKERY CATALOGUE'}</p>
            <h1>{product.name}</h1>
            {product.nameNeedsConfirmation && <p className="catalogue-confirmation">Name confirmation needed before final publication</p>}
            {meta && <p className="catalogue-detail-meta">{meta}{product.digital ? ' · Digital eBook' : ''}</p>}
            {product.digital && !meta && <p className="catalogue-detail-meta">Digital recipe eBook</p>}
            <p className="catalogue-detail-price">{product.price}</p>
            <p className="catalogue-detail-note">Enquire with Tee about this product. Selecting WhatsApp opens a message draft; it does not confirm an order.</p>
            <button className="catalogue-detail-order" type="button" onClick={() => addItem({ id: product.slug, name: product.name, price: parseRand(product.price), image: product.image, imageAlt: product.imageAlt })}>
              Add to Cart <ArrowUpRight aria-hidden="true" />
            </button>
            <a className="catalogue-detail-back" href={getProductWhatsAppUrl(product)} target="_blank" rel="noreferrer">Ask Tee about availability on WhatsApp</a>
            <Link className="catalogue-detail-back" href="/catalogue">Continue browsing the catalogue</Link>
          </div>
        </article>
      </div>
    </section>
  )
}
