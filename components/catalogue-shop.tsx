'use client'

import Image from 'next/image'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Home, Plus, ShoppingBag } from 'lucide-react'
import { catalogueCategories, getProductWhatsAppUrl } from '@/lib/catalogue-products'
import { parseRand, useCart } from '@/components/cart-provider'

export function CatalogueShop() {
  const { addItem } = useCart()
  const [addedProduct, setAddedProduct] = useState('')

  return (
    <section className="catalogue-page">
      <div className="catalogue-width">
        <header className="catalogue-intro">
          <p className="catalogue-eyebrow">TEE&apos;S WARM DELIGHTS · PRODUCT CATALOGUE</p>
          <h1>Something lovely for <em>every table.</em></h1>
          <p className="catalogue-lede">Browse biscuits, baked goods and recipe eBooks. Select a product for its details, or enquire with Tee on WhatsApp.</p>
          <div className="catalogue-intro-links">
            <Link className="catalogue-home-link" href="/"><Home aria-hidden="true" /> Return to homepage</Link>
            <span>Orders and enquiries are not confirmed until arranged with Tee.</span>
          </div>
        </header>

        <nav className="catalogue-jump" aria-label="Catalogue categories">
          {catalogueCategories.map((category) => (
            <a href={`#${category.id}`} key={category.id}>{category.heading}<ArrowRight aria-hidden="true" /></a>
          ))}
        </nav>

        {catalogueCategories.map((category, categoryIndex) => (
          <section className="catalogue-section" id={category.id} key={category.id} aria-labelledby={`${category.id}-heading`}>
            <header className="catalogue-section-heading">
              <div>
                <p className="catalogue-eyebrow">CATEGORY · 0{categoryIndex + 1}</p>
                <h2 id={`${category.id}-heading`}>{category.heading}</h2>
              </div>
              <p>{category.intro}</p>
            </header>
            <div className="catalogue-grid">
              {category.products.map((product) => (
                <article className={`catalogue-card${product.digital ? ' catalogue-card-digital' : ''}`} key={product.slug}>
                  <div className="catalogue-card-image-wrap">
                    <Link className="catalogue-card-image" href={`/catalogue/${product.slug}`} aria-label={`View details for ${product.name}`}>
                      <Image src={product.image} alt={product.imageAlt} fill unoptimized sizes="(max-width: 390px) 48vw, (max-width: 760px) 46vw, (max-width: 1100px) 30vw, 360px" />
                      {product.digital && <span className="catalogue-format-tag">DIGITAL RECIPE</span>}
                    </Link>
                    <button className="catalogue-image-add" type="button" aria-label={`Add ${product.name} to cart`} title={`Add ${product.name} to cart`} onClick={() => {
                      addItem({ id: product.slug, name: product.name, price: parseRand(product.price), image: product.image, imageAlt: product.imageAlt })
                      setAddedProduct(product.name)
                    }}>
                      <ShoppingBag size={18} aria-hidden="true" />
                      <Plus className="catalogue-image-add-plus" size={9} aria-hidden="true" />
                    </button>
                  </div>
                  <div className="catalogue-card-content">
                    <div className="catalogue-product-heading">
                      <h3>{product.name}</h3>
                      {product.nameNeedsConfirmation && <span className="catalogue-confirmation">Name confirmation needed</span>}
                    </div>
                    {(product.quantity || product.recipeCount) && (
                      <p className="catalogue-product-meta">
                        {product.quantity ?? `${product.recipeCount} recipes`}
                        {product.digital && <span> · Digital eBook</span>}
                      </p>
                    )}
                    {product.digital && !product.recipeCount && <p className="catalogue-product-meta">Digital recipe eBook</p>}
                    <p className="catalogue-price">{product.price}</p>
                    <div className="catalogue-card-actions">
                      <Link className="catalogue-details-action" href={`/catalogue/${product.slug}`}>View details <ArrowUpRight aria-hidden="true" /></Link>
                      <a className="catalogue-whatsapp-link" href={getProductWhatsAppUrl(product)} target="_blank" rel="noreferrer">Ask Tee about availability</a>
                    </div>
                    {addedProduct === product.name && <span className="catalogue-cart-feedback" role="status">Added to your shared cart</span>}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}

      </div>
    </section>
  )
}
