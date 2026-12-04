'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, Plus, ShoppingBag } from 'lucide-react'
import { formatRand, parseRand, useCart } from '@/components/cart-provider'
import { catalogueProducts } from '@/lib/catalogue-products'

const featuredSlugs = [
  '6l-assorted-biscuits',
  '6l-assorted-scones-3-flavours',
  'shortbread-biscuits-eet-s',
  '3l-box-assorted-biscuits',
]

const featuredProducts = featuredSlugs
  .map((slug) => catalogueProducts.find((product) => product.slug === slug))
  .filter((product) => product !== undefined)

export default function HomeFeaturedProducts() {
  const { addItem } = useCart()
  const [addedSlug, setAddedSlug] = useState<string | null>(null)

  return (
    <section className="home-products section-pad" aria-labelledby="home-products-title">
      <div className="page-width">
        <header className="home-products-heading">
          <div>
            <p className="eyebrow"><span /> TEE&apos;S WARM DELIGHTS</p>
            <h2 id="home-products-title">Explore baking <em>products.</em></h2>
          </div>
          <Link className="home-products-more" href="/catalogue">Browse the full catalogue <ArrowRight size={15} aria-hidden="true" /></Link>
        </header>
        <div className="home-products-grid">
          {featuredProducts.map((product) => (
            <article className="home-product-card" key={product.slug}>
              <div className="home-product-image-wrap">
                <Link className="home-product-image" href={`/catalogue/${product.slug}`} aria-label={`View ${product.name}`}>
                  <Image src={product.image} alt={product.imageAlt} fill unoptimized sizes="(max-width: 600px) 48vw, (max-width: 1000px) 30vw, 280px" />
                </Link>
                <button className="home-product-add" type="button" aria-label={`Add ${product.name} to cart`} title={`Add ${product.name} to cart`} onClick={() => {
                  addItem({ id: product.slug, name: product.name, price: parseRand(product.price), image: product.image, imageAlt: product.imageAlt })
                  setAddedSlug(product.slug)
                }}>
                  <ShoppingBag size={19} aria-hidden="true" />
                  <Plus className="home-product-add-plus" size={10} aria-hidden="true" />
                </button>
              </div>
              <div className="home-product-details">
                <div>
                  <h3><Link href={`/catalogue/${product.slug}`}>{product.name}</Link></h3>
                  {(product.quantity || product.recipeCount) && <p>{product.quantity ?? `${product.recipeCount} recipes`}</p>}
                </div>
                <strong>{formatRand(parseRand(product.price))}</strong>
              </div>
            </article>
          ))}
        </div>
        <p className="home-product-feedback" role="status" aria-live="polite">{addedSlug ? 'Added to your shared cart.' : ''}</p>
      </div>
    </section>
  )
}
